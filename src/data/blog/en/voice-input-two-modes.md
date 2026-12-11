---
author: Dustin Yuchen Teng
pubDatetime: 2026-07-31T04:00:00Z
title: "Two Ways to Talk to AI: Long-Form Voice Reviews and Cloud vs. Local Transcription"
slug: en/voice-input-two-modes
featured: false
draft: false
tags:
  - ai-workflow
  - productivity
  - gemini
description: 'Use push-to-talk for quick chores, and switch to one long recording when reviewing slides or system architecture before handing the transcript to AI. Includes benchmark numbers comparing the Gemini web app and local Cohere Transcribe 2.0.'
tldr: 'Keep losing your train of thought when talking to AI? Use push-to-talk for small tasks, and record one uninterrupted rant when walking through a whole deck or complex idea. If you don''t want to mess with setup, drag the audio straight into the Gemini web app: a 23-minute recording came back in 55 seconds with zero typos.'
signature: "9"
---

Reading a transcript of myself reviewing slides for the first time recently, I was shocked by how grumpy I sound when talking to my computer screen:

> "Come on, who made these slides? This makes zero sense. Why is this split across so many pages? Seriously, what is this?"
>
> "What you have right now is honestly terrible. Go tell another tool to redo a bolder version."

When my girlfriend first saw me muttering angrily at my screen like that, it freaked her out a bit, though I think she's gotten used to it now (?). Staring at that wall of text, my only thought was: "Please don't get mad and hang up on me, Claude, thanks."

Back in March, I was still wishing AI coding and command tools had built-in voice input. Once Claude Code and Codex (two AI tools that read and edit local computer files directly to revise drafts and write code) rolled out microphone support one after another, I realized tool support was just step one. The trickier part was figuring out how to get my own pace of thinking out loud.

## Push-to-talk for short commands, one continuous take for big tasks

At first I assumed I was a short-command person, so I installed little utilities like SayIt where you hold a key to talk and let go to turn it straight into text. For everyday small chores, it feels great: you think of a line, say it, and move on.

Once I needed to walk through the logic of a whole course slide deck, audit system architecture, or do a full review pass, I found myself leaning toward recording one uninterrupted take instead. I open QuickTime on my Mac, hit record, keep my eyes on the screen, and talk through every issue I spot from start to finish. Reviewing a long document that way actually makes it easy to slip into a deep flow state. When I'm done talking, I hand the audio file to AI to transcribe and make the edits based on what I said.

I'm still finding my balance between the two modes: push-to-talk for scattered little tasks, and a full uninterrupted recording whenever I need to sort through my thoughts without breaking focus.

## Turning "talk while looking" into a daily review habit

Fitting long recordings into a daily review workflow is pretty straightforward: hit record, talk straight through all your revision notes while looking at the screen, drop the audio file into the Gemini web app (Google's AI chat website) to get a transcript, and copy-paste the whole thing into Claude Code to carry out the edits.

## Getting long audio into text: cloud vs. local

The only real bottleneck with recording in one long take is turning a fifteen- or twenty-minute audio file into text quickly. Right now the two practical routes are cloud and local, depending on whether your audio is okay to upload.

If there are no confidentiality concerns and uploading is fine, the easiest zero-setup move is dragging the audio file straight into the Gemini web app. Backed by Google's compute, nothing else really comes close right now: I dragged in a 23-minute recording, and it finished transcribing in 55 seconds with zero typos. One click copies the transcript so you can hand it off to an AI agent (an AI that takes over and runs multi-step tasks on its own) to get the work done.

If even opening a browser to drag a file in feels like too much friction and you want transcription wired straight into an automated pipeline, you can have Claude Code or Codex call a cloud model in the background to transcribe it (the setup command is in the appendix at the end). One detail matters a lot here: tell the multimodal model (an AI model that understands text and audio together) to read the audio file directly, listen to it, and write out the words. Do not let it call an external Whisper setup (the classic open-source speech-to-text model) or slice the audio up first with ffmpeg (a low-level tool for processing audio and video). Native transcription has roughly the same error rate as standard tools, runs way faster, and comes with built-in speaker recognition. If you already pay for Google Drive and have the bundled AI quota sitting around, letting Codex or Claude Code call it in the background for grunt work like voice transcription, image recognition, and summarizing long documents works pretty well. Just the day before, I spun up 10 Gemini agents at once to read a 193-page report, and burning through quota that came bundled with cloud storage didn't hurt one bit.

On the flip side, if the audio can't leave your machine, you can go with Cohere Transcribe 2.0 (a speech-to-text model that runs offline on your own computer). Testing it on two mixed Mandarin-and-English audio clips (one 6 minutes, one 14 minutes), here is how the two versions performed:

- Cohere Transcribe 2.0: transcribed in 11 seconds / 22 seconds, used 2GB of memory, 5% error rate.
- Lighter version: transcribed in 4 seconds / 8 seconds, used 0.8GB of memory, 8% error rate.

Overall, it's slightly behind Gemini's voice transcription, which is fast, accurate, and identifies speakers, yet it's already miles ahead of older models like Qwen 3 ASR (another open-source speech recognition model) and Whisper. I've already swapped out the old model on my machine for it.

## A few practical notes from daily use

A couple of small things are worth knowing upfront before plugging long recordings into your daily routine.

First, filler words. Any recording is going to have plenty of "ums" and "ahs." If the transcript needs to be kept as a formal record, you can clean those up afterward. If you're feeding it straight to AI as instructions to get work done, ignore them completely. On a subscription plan, those extra tokens (the units AI uses to count text volume) barely register.

Second, post-processing for the local model. Cohere Transcribe 2.0 doesn't identify different speakers on its own, so if you need speaker labels you can pair it with pyannote (an open-source tool built to separate different speakers). Its raw output also comes out without punctuation and puts Chinese in Simplified characters, though pairing opencc (a Simplified-to-Traditional Chinese converter) with a cheap language model cleans both up fast. People have also recommended other speech-to-text models to me before. I tried one of them: its strongest suit was recognizing Taiwanese Hokkien, though its Mandarin accuracy trailed Qwen by just a hair.

## Appendix

If you want to put the AI quota bundled with your Google Drive plan to work, have your Claude Code or Codex read the configuration below to set up a dedicated skill (make sure you've logged into your account in the antigravity CLI terminal tool first):

```bash
agy -p "請直接使用你自己的多模態原生音訊理解能力，完整轉錄以下音檔為逐字稿。不要嘗試呼叫 whisper、ffmpeg 分析或任何外部語音轉文字工具，直接把音檔本身讀進來聽並轉寫。音檔路徑：<絕對路徑>。請完整逐字轉錄，不要摘要、不要省略，並在每段開頭標註講者與時間戳 [MM:SS]。" --model "gemini-3.6-flash-high" --add-dir <音檔所在目錄> --dangerously-skip-permissions
```

The core of this command is the prompt design: it forces the model to transcribe directly using its native audio understanding, skips external whisper and ffmpeg preprocessing, and outputs a full verbatim transcript complete with speaker labels and `[MM:SS]` timestamps, targeting the `gemini-3.6-flash-high` model.

<!--
2026-10-09 W42 addendum: Verbatim from the 10-05 17:05 Threads post (added half-width spaces, normalized particle character). Added non-original text: section subheading (framing line).
-->

<!--
List of added non-original sentences (fidelity disclosure):
1. "With full-length recordings, the bottleneck is transcription. Here is what I use right now." - Type: transition (bridging the full-recording habit from Source A to the transcription setup in Source B)
2. "Someone asked how accurate this transcription method is." - Type: transition (Source D was originally a reply to someone's question; restored the context being answered)
3. "People have also recommended other STT models." - Type: transition (Source E was originally a reply to someone's recommendation; restored the context being answered)
4. "Just the day before, I spun up 10 gemini agents at once..." - Type: adaptation (original said "yesterday"; changed "yesterday" to "the day before" because the article is detached from the post's original timeline)
5. "Back in March, I was still wishing:" "Once the tools caught up one by one, the question became how to actually use them." - Type: merged aside (Please give me voice input, merged from the 2026-08-14 weekly newsletter)
All remaining sentences are verbatim from source materials or adjusted only for punctuation and line breaks (including rejoining a command broken across lines for mobile layout into a single line, and removing emoji).

2026-10-26 stitched flow edit:
- "I tried one of them before: its strongest suit was recognizing Taiwanese Hokkien, though its Mandarin accuracy trailed qwen by just a hair." - Type: adaptation (supplied pronoun antecedent)
- "If running a CLI feels like too much hassle, there is actually a simpler zero-setup option." - Type: transition
Turned addendum headings into natural section headings, added transitional lines, and clarified pronoun references for STT models.
-->

<!--
2026-11-12 archive audit and full rewrite: Consolidated scattered social post fragments into one coherent narrative, distinguished the thinking contexts for push-to-talk versus long-form recording, and moved technical commands into the appendix so the core transcription criteria apply generally across current multimodal models.
-->

<!--
2026-12-11 merged and rewritten in full: Merged local transcription benchmarks for Cohere Transcribe 2.0 and the workflow of handing long recordings to the Gemini web app before pasting the transcript into Claude Code for review. Reorganized into a single narrative covering the two voice modes, daily review habits, cloud vs. local transcription choices, practical caveats, and the appendix, while concentrating internal command-line tool details in the appendix.
-->
