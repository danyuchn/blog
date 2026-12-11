---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-10T04:00:00Z
title: "Just Telling AI 'You Know What I Want': When You Can Let Go and When You Can't"
slug: en/you-know-what-i-want-prompting
featured: false
draft: false
tags:
  - ai-workflow
  - opinion
  - gemini
description: 'When can you just tell AI "you know what I want" and step back, and when shouldn''t you? Reversibility, follow-up checks, and whether you''re actually willing to accept answers beyond what you know.'
---

The most annoying moment when you're getting AI to do work for you is probably when it stops mid-run and dumps a long list of questions in your lap, waiting for you to decide.

Anyone who uses ChatGPT, Claude, or Gemini has seen the prompt-writing tutorials: fill in all the background, assign a clear role, break down every step, lock down the output format, as if leaving out half a sentence will send the whole thing off the rails. Yet the line I say most often these days to Neon (one of Google's Gemini models) is the exact opposite:

"Go ahead and run with it. You know what I want."

I don't even bother typing my usual instruction telling it to keep going until the goal is done. I toss that line in and walk away. "And the result actually matched what I wanted." When I saw how it turned out, even I couldn't help asking myself: "Does this count as delusional prompting?"

Sounds lazy, right? After talking with readers over the past few days, though, I think three things are worth unpacking: how people worked their way up to this almost hands-off style, which tasks you can let go of like this and which ones you can't, and whether you can stomach the answers it gives you once you really do let go.

## Prompts kept getting thicker, only to end up in the "psychic era"

A few days ago, a reader mapped out how people's communication with AI has evolved, and it hit home for me.

At the start, everyone was just feeling things out and asking AI to do a single task. Later we learned role-play, even calling up several roles at once to collaborate. Further down the line, people started feeding it project docs, history logs, saved memory, and custom skills, while setting up tools, permissions, test environments, and verification checks so it could loop toward a goal on its own. At the far end of that progression, you hand over responsibilities, goals, a budget, and permissions, then tell it to assemble its own team, assign tasks, cross-check the work, and report back only when needed.

Look at that whole arc and talking to AI starts to resemble writing a thick corporate policy manual. After reading that list, I couldn't resist adding one more stop at the bottom, which I called the "psychic era":

"You know what I want, just go do it, decide everything yourself, and if anything goes wrong I'll come back and settle the score with you"

At this point, I joke that I've "gone all the way from vibe coding to delusional coding," "or maybe call it manifestation coding (?"

Jokes aside, when real decisions are on the table, I still draw a clear line in my head.

## Whether you can let go comes down to whether you can undo a mistake

Back to that opening scene: when AI drops a pile of decisions on you all at once, what do you usually do?

Most people start by knocking out the small questions they already know how to answer, then ask the AI to explain the bigger ones they don't quite follow. That sounds reasonable, except as long as you're grading items line by line, you're still babysitting and micromanaging the whole run, and you're still the one getting worn out.

When that happens now, I flip it around and throw the ball right back:

"Figure out on your own which ones are reversible and which ones are irreversible. For the reversible ones, use your own judgment, I authorize you to just do them and attach your reasons. If I want to overturn anything, I'll come back to you."

Saying that alone isn't enough. I follow it with one more line as a follow-up check:

"Once you're done, set up a schedule for me to come back and measure in X days to see if anything broke during this period."

Put those two lines together and you have my standard for letting go. The principle comes down to one sentence: [first ask, "if this goes wrong, can we roll it back?"](/blog/posts/en/one-way-door-two-way-door-ai).

As long as a mistake can be undone, there's no reason for the work to sit around waiting for your nod. Authorize the AI to make the call, require it to attach its reasoning so you have something to check if you want to reverse course later, and schedule a check-in a few days out to see whether anything broke in the meantime. As for irreversible decisions you can't walk back once they go wrong, those two lines never authorize the AI to touch them, so they stay out of bounds by default.

Once you draw that line, things get a lot lighter, because you finally stop micromanaging and become willing to "let the kid (the model) who has grown up and gotten smart run free."

## The real price of letting go: whether you dare to try it its way once

Once you separate reversible from irreversible, is everything smooth sailing? Honestly, the part that trips people up usually comes right after.

One reader pointed out a very human blind spot you run straight into when you use AI in this bold, half-delusional way: "AI can think outside your box for you, even when you aren't willing to step out of it yourself."

He shared what had happened to him just a few days earlier. His short-video workflow originally allowed videos up to 90 seconds. Before this, he reviewed his performance with AI every day, and every single time, the AI advised him to cut the cap down to 30 to 60 seconds for better viewer retention.

He couldn't get past it mentally. Ninety seconds already felt short enough; if he cut it down even further, how could he possibly finish saying what he needed to say? He left the cap alone for days, until one night he finally figured, fine, let's give it a shot.

The moment he changed the limit, the way the AI handled the videos changed too. It started aggressively trimming repetition and checking whether a single second was wasted. The videos he posted that night and the next day pulled in much better numbers than before.

His takeaway was blunt: he sees this as the biggest bottleneck in the whole approach. Daring to give bold instructions is one thing; accepting advice or results that go past what you currently believe is something else entirely. AI can keep proposing moves you wouldn't have thought of, yet when an idea sitting in front of you makes you think "no way that works," you still need enough experience or nerve to let it run for real once.

That is the price of letting go. After reading his story, all I replied was: "I just go straight to sleep Can't be scared if I don't look."

## A few caveats

Let me put this plainly before wrapping up: when I originally wrote "Does this count as delusional prompting?", I wrote it as an open question and didn't treat it as a settled conclusion. This isn't a proven method, and I don't have data showing that talking to AI like this beats writing detailed prompts.

What I actually pair it with is authorizing only reversible tasks, requiring reasons attached, leaving room to overturn decisions, and scheduling a check a few days later to measure whether anything broke. That combination is simply how I prefer to work right now.

Next time AI stalls out and hands you a long list of questions, have it sort out which ones can be undone first. Authorize it to handle the reversible ones on its own with its reasons attached, set a schedule to check back in a few days, and if anything goes wrong, come back and settle the score then.

<!--
Source mapping for verbatim quotes and numbers:
- "Go ahead and run with it. You know what I want.": 2026-12-06 14:23 post
- "And the result actually matched what I wanted.": 2026-12-06 14:23 post
- "Does this count as delusional prompting?": 2026-12-06 14:23 post
- "psychic era": 2026-12-09 11:52 comment
- "You know what I want, just go do it, decide everything yourself, and if anything goes wrong I'll come back and settle the score with you": 2026-12-09 11:52 comment
- "gone all the way from vibe coding to delusional coding": 2026-12-09 20:12 post
- "or maybe call it manifestation coding (?": 2026-12-09 20:12 post
- "Figure out on your own which ones are reversible and which ones are irreversible. For the reversible ones, use your own judgment, I authorize you to just do them and attach your reasons. If I want to overturn anything, I'll come back to you.": 2026-12-08 06:55 post
- "Once you're done, set up a schedule for me to come back and measure in X days to see if anything broke during this period.": 2026-12-08 06:55 post
- "You know what I want": 2026-12-06 14:23 post, 2026-12-09 11:52 comment
- "let the kid (the model) who has grown up and gotten smart run free": 2026-12-08 06:55 post
- "AI can think outside your box for you, even when you aren't willing to step out of it yourself": 2026-12-09 21:41 comment (quoting a reader's point)
- Numbers 90 seconds, 30 to 60 seconds: 2026-12-09 21:41 comment (quoting a reader's short-video case)
- "I just go straight to sleep Can't be scared if I don't look": 2026-12-09 21:41 comment
-->
