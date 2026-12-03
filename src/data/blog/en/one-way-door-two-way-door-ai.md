---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-03T04:00:00Z
title: "Ask This Before Using AI: Can You Undo It?"
slug: en/one-way-door-two-way-door-ai
featured: false
draft: false
tags:
  - ai-workflow
  - opinion
  - productivity
description: 'AI amplifies who you already are. If you''re overly cautious like me, a one-way vs. two-way door check lets you hand reversible work straight to AI and slow down only for the calls you can''t undo.'
---

AI amplifies who you already are. By nature, I am overly cautious and obsess over small details. When I worked with AI agents, that meant we spent all our time debating boundaries, risks, and constraints until my hands were tied and the moment had passed.

What actually changed how I think and make decisions was an idea from Jeff Bezos: one-way doors and two-way doors.

## One-way and two-way doors: Fast if reversible, slow if not

A one-way door is an irreversible decision. Once you walk through, you cannot come back, so it calls for care. A two-way door is reversible, which means you should decide quickly and start moving.

This matters even more with AI. The speed AI gives you has already turned a lot of one-way doors into two-way doors. Looking back, for most experiments, "you just go for it. Even if there's risk, it's all reversible, so you really have nothing to lose."

## Cutting a year's worth of third-party skills and two-thirds of my rules

On top of changing how I make decisions, I also cleaned up my AI workspace recently. Over the past year, I had installed a pile of third-party "Skills" (instruction files for AI) in Claude Code that were mostly junk and ate up a ton of startup tokens. In the end, I decided to wipe them out.

After the purge, I was down to fewer than 20 third-party skills in Claude Code. Everything felt much cleaner, and "the model didn't make any more mistakes." That tells me most of those skills were just leftovers from older models, and newer training has already baked them in. My attitude toward this kind of setup is simple: "toss it first, and if you realize after a while you don't need it, you really don't need it."

I ran the same audit on my own workflow rules (my harness) for AI. First I backed everything up, then I had the model review the rules I had written after past mistakes and flag the ones it probably already knew by default. Then I cut them straight out. At one point I deleted two-thirds of my rules in a single pass. A week later, I checked my conversation logs. If the model hadn't tripped up, the rule stayed gone; if it had, I only added that specific one back. The result was blunt: "out of hundreds of rules I cut, fewer than ten came back."

## The three skills I refused to delete

Even after cutting almost everything else, there are three skills I kept. They matter enough that I reach for them every few days.

The first is First Principles. It feels like having Elon Musk in the room: right off the bat, it asks whether a requirement can be dropped and what the thing actually boils down to, then pushes back on made-up assumptions and rebuilds the logic from scratch. I used to have a whole stack of business skills installed. Now this one covers all of them.

The second is "Grill me," which flips the table and makes the AI interrogate me. AI still has a bad habit of wandering off and agreeing with everything. Whatever wild idea I throw at it, it plays along, until "nothing actually gets done, and I just end up with a pile of daydreams." This skill gives the AI the spine to narrow down my decision tree. I call it Bill Gates, since from what I've heard, Gates ran Microsoft meetings the same way, drilling into every branch of a decision until nothing was left vague.

The third is the One-Way Door / Two-Way Door check from earlier.

Over time, my approach to other people's workflows became "mostly borrowing ideas and folding them into my own setup instead of copying them as-is." I merged those three skills into one called `/bmg` (short for Bezos, Musk, and Gates). Running it feels like putting Bill Gates, Jeff Bezos, and Elon Musk on rotation as advisors working for you. I published the setup at [bmg-skill](https://github.com/danyuchn/bmg-skill), and I hope it turns into a decision tool you use every day too.

## When to slow down, and how to prune your rules

Separating one-way and two-way doors comes down to treating each side for what it is: take your time on irreversible calls, and move fast on the ones you can undo.

As for cleaning up the rules you wrote for AI, back them up first, make the cut, and wait a week before reviewing your conversation logs. If the model didn't mess up, leave the rule out. If it did, put back only that one.

<!--
Source traceability table (quoted author lines and figures in the text)

Author quotes (translated from the original Chinese):
1. "you just go for it. Even if there's risk, it's all reversible, so you really have nothing to lose." — src/01-post.md
2. "the model didn't make any more mistakes." — src/01-post.md
3. "toss it first, and if you realize after a while you don't need it, you really don't need it." — src/01-post.md
4. "out of hundreds of rules I cut, fewer than ten came back." — src/02-prune.md
5. "nothing actually gets done, and I just end up with a pile of daydreams." — src/01-post.md
6. "mostly borrowing ideas and folding them into my own setup instead of copying them as-is." — src/01-post.md

Figures:
1. "past year" (a year's worth) — src/01-post.md
2. "fewer than 20" — src/01-post.md
3. "two-thirds" — src/02-prune.md
4. "a week" (appears twice) — src/02-prune.md
5. "hundreds" / "fewer than ten" — src/02-prune.md
6. "three" (three skills) — src/01-post.md
7. "every few days" — src/01-post.md
8. "one" (merged into one) — src/01-post.md
-->
