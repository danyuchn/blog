// Zero-dependency CommonMark CJK-friendly emphasis/strong tokenizer for remark/micromark.
// Fixes CommonMark §6.2 flanking failures where `**` sits between a CJK character
// and CJK punctuation, e.g. `從**第一關（...）**開始` or `改用**「蒸餾法」**`.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck — micromark internal event/token types are untyped in Astro's hoisted deps.
import { push, splice } from "micromark-util-chunked";
import { classifyCharacter } from "micromark-util-classify-character";
import { resolveAll } from "micromark-util-resolve-all";

const OPENING_PUNCT = new Set([
  0x0028, // (
  0x005b, // [
  0x007b, // {
  0x2018, // ‘
  0x201c, // “
  0x3008, // 〈
  0x300a, // 《
  0x300c, // 「
  0x300e, // 『
  0x3010, // 【
  0x3014, // 〔
  0xff08, // （
  0xff3b, // ［
  0xff5b, // ｛
]);

const CLOSING_PUNCT = new Set([
  0x0029, // )
  0x005d, // ]
  0x007d, // }
  0x2019, // ’
  0x201d, // ”
  0x3001, // 、
  0x3002, // 。
  0x3009, // 〉
  0x300b, // 》
  0x300d, // 」
  0x300f, // 』
  0x3011, // 】
  0x3015, // 〕
  0xff01, // ！
  0xff09, // ）
  0xff0c, // ，
  0xff1a, // ：
  0xff1b, // ；
  0xff1f, // ？
  0xff3d, // ］
  0xff5d, // ｝
]);

function isCjkChar(code) {
  if (code === null || code < 0) return false;
  return (
    (code >= 0x3040 && code <= 0x30ff) ||
    (code >= 0x3400 && code <= 0x4dbf) ||
    (code >= 0x4e00 && code <= 0x9fff) ||
    (code >= 0xac00 && code <= 0xd7af) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0x20000 && code <= 0x2fa1f)
  );
}

function isCjkPunct(code) {
  if (code === null || code < 0) return false;
  return (
    (code >= 0x3000 && code <= 0x303f) ||
    (code >= 0xff01 && code <= 0xff0f) ||
    (code >= 0xff1a && code <= 0xff20) ||
    (code >= 0xff3b && code <= 0xff40) ||
    (code >= 0xff5b && code <= 0xff65) ||
    code === 0x2014 ||
    code === 0x2018 ||
    code === 0x2019 ||
    code === 0x201c ||
    code === 0x201d ||
    code === 0x2026
  );
}

function movePoint(point, offset) {
  point.column += offset;
  point.offset += offset;
  point._bufferIndex += offset;
}

function resolveAllAttention(events, context) {
  let index = -1;
  let open;
  let group;
  let text;
  let openingSequence;
  let closingSequence;
  let use;
  let nextEvents;
  let offset;

  while (++index < events.length) {
    if (
      events[index][0] === "enter" &&
      events[index][1].type === "attentionSequence" &&
      events[index][1]._close
    ) {
      open = index;
      while (open--) {
        if (
          events[open][0] === "exit" &&
          events[open][1].type === "attentionSequence" &&
          events[open][1]._open &&
          context.sliceSerialize(events[open][1]).charCodeAt(0) ===
            context.sliceSerialize(events[index][1]).charCodeAt(0)
        ) {
          if (
            (events[open][1]._close || events[index][1]._open) &&
            (events[index][1].end.offset - events[index][1].start.offset) % 3 &&
            !(
              (events[open][1].end.offset -
                events[open][1].start.offset +
                events[index][1].end.offset -
                events[index][1].start.offset) %
              3
            )
          ) {
            continue;
          }

          use =
            events[open][1].end.offset - events[open][1].start.offset > 1 &&
            events[index][1].end.offset - events[index][1].start.offset > 1
              ? 2
              : 1;
          const start = { ...events[open][1].end };
          const end = { ...events[index][1].start };
          movePoint(start, -use);
          movePoint(end, use);
          openingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start,
            end: { ...events[open][1].end },
          };
          closingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start: { ...events[index][1].start },
            end,
          };
          text = {
            type: use > 1 ? "strongText" : "emphasisText",
            start: { ...events[open][1].end },
            end: { ...events[index][1].start },
          };
          group = {
            type: use > 1 ? "strong" : "emphasis",
            start: { ...openingSequence.start },
            end: { ...closingSequence.end },
          };
          events[open][1].end = { ...openingSequence.start };
          events[index][1].start = { ...closingSequence.end };
          nextEvents = [];

          if (events[open][1].end.offset - events[open][1].start.offset) {
            nextEvents = push(nextEvents, [
              ["enter", events[open][1], context],
              ["exit", events[open][1], context],
            ]);
          }

          nextEvents = push(nextEvents, [
            ["enter", group, context],
            ["enter", openingSequence, context],
            ["exit", openingSequence, context],
            ["enter", text, context],
          ]);

          nextEvents = push(
            nextEvents,
            resolveAll(
              context.parser.constructs.insideSpan.null,
              events.slice(open + 1, index),
              context
            )
          );

          nextEvents = push(nextEvents, [
            ["exit", text, context],
            ["enter", closingSequence, context],
            ["exit", closingSequence, context],
            ["exit", group, context],
          ]);

          if (events[index][1].end.offset - events[index][1].start.offset) {
            offset = 2;
            nextEvents = push(nextEvents, [
              ["enter", events[index][1], context],
              ["exit", events[index][1], context],
            ]);
          } else {
            offset = 0;
          }
          splice(events, open - 1, index - open + 3, nextEvents);
          index = open + nextEvents.length - offset - 2;
          break;
        }
      }
    }
  }

  index = -1;
  while (++index < events.length) {
    if (events[index][1].type === "attentionSequence") {
      events[index][1].type = "data";
    }
  }
  return events;
}

function tokenizeAttention(effects, ok) {
  const attentionMarkers = this.parser.constructs.attentionMarkers.null;
  const previous = this.previous;
  const before = classifyCharacter(previous);
  let marker;
  return start;

  function start(code) {
    marker = code;
    effects.enter("attentionSequence");
    return inside(code);
  }

  function inside(code) {
    if (code === marker) {
      effects.consume(code);
      return inside;
    }
    const token = effects.exit("attentionSequence");
    const after = classifyCharacter(code);

    const cjkOpen =
      marker === 42 &&
      after === 2 &&
      !CLOSING_PUNCT.has(code) &&
      (isCjkChar(previous) || isCjkPunct(code));
    const cjkClose =
      marker === 42 &&
      before === 2 &&
      !OPENING_PUNCT.has(previous) &&
      (isCjkChar(code) || isCjkPunct(previous));

    const open =
      !after ||
      (after === 2 && Boolean(before)) ||
      cjkOpen ||
      attentionMarkers.includes(code);
    const close =
      !before ||
      (before === 2 && Boolean(after)) ||
      cjkClose ||
      attentionMarkers.includes(previous);
    token._open = Boolean(marker === 42 ? open : open && (before || !close));
    token._close = Boolean(marker === 42 ? close : close && (after || !open));
    return ok(code);
  }
}

const cjkAttention = {
  name: "cjkAttention",
  resolveAll: resolveAllAttention,
  tokenize: tokenizeAttention,
};

export default function remarkCjkFriendly() {
  const data = this.data();
  data.micromarkExtensions ??= [];
  data.micromarkExtensions.push({
    disable: { null: ["attention"] },
    text: {
      42: cjkAttention,
      95: cjkAttention,
    },
  });
}
