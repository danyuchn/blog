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

Lately, the line I say most often to Neon (one of Google's Gemini models) sounds a little ridiculous out loud:

"Go ahead and do it. You know what I want."

I don't even bother typing my usual command telling it to keep going until the goal is met. I just drop that line and walk away. "And the result actually matched what I wanted." I caught myself asking: "Does this count as delusional prompting?"

If you use ChatGPT, Claude, or Gemini regularly, you've probably seen plenty of guides on how to write prompts: fill in the background, set the role, break down every step, lock down the output format. Leave out one detail, and the AI goes off the rails. So when I say something like that, it really does sound lazy, maybe even irresponsible.

Forget whether the model and I have some special rapport. Two much more practical questions are worth thinking about: how do I decide what I can hand off like this, and what bottleneck shows up once I actually let go?

## From Rulebooks to the "Telepathy Era"

A reader once mapped out how people's communication with AI has evolved, and you can picture every step of it. First came the fumbling stage, where you just asked it to do something. Then came role-playing, even assigning multiple roles to collaborate at once. After that, people started feeding in project docs, past logs, persistent memory, and dedicated skills, setting up tools, permissions, and test environments so the AI could loop on a goal on its own, or even spin up its own team of agents, split up tasks, and cross-review each other, all the way to autonomous operations with defined responsibilities and budgets.

The whole progression started looking more and more like writing a corporate handbook. After reading it, I couldn't help adding one final stage at the end, the "Telepathy Era":

"You know what I want. Just go do it, decide everything yourself, and if there's a problem, I'll come back and settle the score with you."

People used to call working with AI by feel "vibe coding." I joked that I had "really gone from vibe coding to delusional coding," "or maybe manifestation coding (?)."

Jokes aside, when actual decisions come up, I do draw a clear line.

## When You Can Let Go, and When You Can't

When you get AI to do real work, you often hit an annoying moment: it gets partway through, then dumps a pile of decisions back on your lap. Most people's first instinct is to answer the small ones they understand and ask the AI to explain the bigger ones they don't.

Going through them one by one like that is still micromanaging. Instead, I tell it straight up:

"Figure out for yourself what's reversible and what isn't. For anything reversible, use your own judgment. You have my permission to just do it and attach your reasoning. If I want to overturn it, I'll come back to you."

Then I add one more line:

"Once you're done, set up a schedule to come back in X days and measure whether anything went wrong in the meantime."

That's the whole test for whether you can hand something off telepathically. The core question is simple: [first ask whether you can undo it if it goes wrong](/blog/posts/en/one-way-door-two-way-door-ai).

As long as a mistake can be rolled back, you can ask the model to include its reasoning, keep the option to overturn it, and schedule a check a few days later to see if anything broke. That's when letting go makes sense. You don't need to step in at every small fork in the road. Just let the smarter model make the call.

As for how to handle irreversible decisions, those few lines don't say. The authority I'm giving it only covers the reversible part.

Once you learn where that line sits, you can finally stop micromanaging everything and "let the kid (the model) who has grown up and gotten smart run free."

## The Cost of Letting Go: Can You Accept Answers Beyond What You Know?

Even if you draw the line between reversible and irreversible cleanly, once you actually let go, you run into a very human wall.

A reader pointed out an easy-to-miss downside of pushing AI this hard: "AI can help you break out of your own assumptions, but you might not be willing to jump."

He shared a recent experience of his own. His short-form video workflow originally allowed videos up to 90 seconds, yet during his daily reviews with AI, the model kept telling him to cap them at 30 to 60 seconds for better retention. He couldn't get past it. He felt 90 seconds was already short enough and wondered how he could possibly fit everything in if he cut it further, so he ignored the advice for days.

One night, he finally decided to try it. Once he changed the cap, the way the AI handled his videos changed too. It started hunting down repetition and checking whether any second was wasted. The videos he published afterward performed much better than before.

His takeaway was spot on: in his view, this is the biggest bottleneck of the whole approach. Giving bold instructions doesn't mean you're ready to accept suggestions or results that clash with what you already believe. AI can keep throwing out ideas you'd never think of on your own, yet you still need enough experience or nerve to let an idea that feels impossible actually run once.

When he shared that, my reply was: "I just go straight to sleep. Can't be scared if I don't look."

## Where This Approach Ends

To be clear, when I wrote "Does this count as delusional prompting?", I asked it as a question, not a verdict. There is no data proving this works better than writing detailed prompts, and it isn't a tested method.

What I pair it with is delegating reversible work, requiring reasoning, leaving room to overturn the call, and scheduling a check a few days later to see if anything broke. That's just how I currently do it, not a proven explanation for why it works.

Next time AI drops a pile of options on you and stalls you out, try it this way: tell it to sort out what's reversible, authorize it to act on the reversible ones with its reasoning attached, schedule a follow-up check in a few days, and step back in to overturn it if anything goes wrong.

<!--
Source mapping for quotes and numbers:
- "Go ahead and do it. You know what I want.": 2026-12-06 14:23 post
- "And the result actually matched what I wanted.": 2026-12-06 14:23 post
- "Does this count as delusional prompting?": 2026-12-06 14:23 post
- "Telepathy Era": 2026-12-09 11:52 comment
- "You know what I want. Just go do it, decide everything yourself, and if there's a problem, I'll come back and settle the score with you.": 2026-12-09 11:52 comment
- "really gone from vibe coding to delusional coding": 2026-12-09 20:12 post
- "or maybe manifestation coding (?)": 2026-12-09 20:12 post
- "Figure out for yourself what's reversible and what isn't. For anything reversible, use your own judgment. You have my permission to just do it and attach your reasoning. If I want to overturn it, I'll come back to you.": 2026-12-08 06:55 post
- "Once you're done, set up a schedule to come back in X days and measure whether anything went wrong in the meantime.": 2026-12-08 06:55 post
- "You know what I want": 2026-12-06 14:23 post, 2026-12-09 11:52 comment
- "let the kid (the model) who has grown up and gotten smart run free": 2026-12-08 06:55 post
- "AI can help you break out of your own assumptions, but you might not be willing to jump": 2026-12-09 21:41 comment (quoting a reader's view)
- Numbers 90 seconds, 30 to 60 seconds: 2026-12-09 21:41 comment (quoting a reader's short-video case)
- "I just go straight to sleep. Can't be scared if I don't look.": 2026-12-09 21:41 comment
-->
