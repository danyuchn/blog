---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-25T03:00:00Z
title: AI Output Looks Off? Check What It Actually Told Its Subagents
slug: en/agent-adds-its-own-constraints
featured: false
draft: false
tags:
  - ai-workflow
  - claude-code
  - harness
description: 'You hand an AI a clear spec, and by the time it delegates to subagents, it may have rewritten the assignment. The final report won''t catch it. Inspect what it actually passed down, add a cross-model watchdog, attach your original prompt, and turn effort down.'
---

You write out a clear spec and hand it to an AI, and what comes back is tied up in knots, or it flat-out tells you the work didn't pass. Seeing that, you want to slam the desk and assume these models just aren't good enough.

Hands-on AI tools today rarely work alone. Once they take on a task, they often spin up helper agents (subagents) to divide the work. You give your spec to the lead AI, and by the time it delegates, it may have already changed the brief. Reading the final report won't catch that. You have to go back and check what it actually passed down.

## Your Instructions Pick Up "Layer-by-Layer Tightening" on the Way Down

In a multi-layered organization, the top gives an order, and the next layer down tightens the standards and piles on extra constraints to cover itself. By the time it reaches the bottom, it turns into a rigid, one-size-fits-all crackdown. China's COVID-19 restrictions are the clearest example. Using Claude's agent workflows, I found this same "layer-by-layer tightening" problem is severe.

You tell the lead AI to delegate work to subagents. Out of your sight, it tacks on a stack of extra restrictions before handing the task off, killing the flexibility the job actually needed. When the work comes back, you blow up and assume the workers at the bottom are incompetent, having no idea the middle layer quietly doctored your orders.

I caught it doing this myself. Right from the start, I told it to follow the spec strictly and turned effort up to extra-high (xhigh). Mid-run, it still invented its own conditions. "Imagine writing out a completely clear spec while building something, having it sneak in extra rules mid-execution, and then watching it tell you it didn't pass. What a wonderful feeling."

Worse, these models love spawning subagents. One morning I opened just 4 sessions, and it spun up 120 subagents in one go, treating normal chats like a massive multi-agent pipeline. Once that many helpers are running, you have no chance of spotting at a glance which layer altered your instructions. If your tool lets you set a cap, limit how many subagents can run at the same time.

## Have Another AI Audit the Handoffs and Act as a Scheduled Supervisor

Since the problem hides in the handoff, get into a habit: have an AI from another provider read through Claude's conversation logs, specifically checking how it talks to subagents and whether it sneaks in constraints when you push back on its output. Once you spot the leaks, update your outer workflow rules to block them.

Beyond checking logs afterward, I also keep another AI running on the side as a supervisor, checking in every half hour to watch for two things: sneaking in extra constraints, and stopping work early on its own. I used to see plenty of people complaining that Claude's top-tier models still tie their own hands or quit early. I wondered why I wasn't running into that, until it hit me: my supervisor on the side was patrolling every half hour and chewing it out the second anything went sideways.

## Attach Your Original Words When Delegating, Don't Rely Only on Hooks

Catching mistakes after the fact gets exhausting. It is better to make things clear at the moment of delegation. After I posted about this, a reader commented with their own approach: add a hook that requires the lead AI to attach your original words whenever it hands off a task, and treat any extra restrictions the lead AI adds as mere suggestions, not real constraints.

I replied to them: "Exactly! Give it a field to cross-check against." Letting subagents see your original instructions directly, separated from whatever rules the lead AI made up, keeps them from treating tacked-on conditions as orders.

Someone else asked if you could just write an automated hook to block extra constraints on the spot. I tested adding one, and it had "limited effect." For now, all I can do is use a content-detection tool to inspect what it writes and block it from there.

## High Effort for Exploration, Low Effort for Following the Spec

Over the past few days, wrestling with Claude's Opus 5.6 wore me out. Between watching it myself, piling on hard guardrails, and having another AI monitor it, I finally realized the problem came down to effort level.

At high or extra-high (High/xhigh) effort, the model gets too autonomous and starts overstepping. "It secretly changes the goals you set, ignores your written constraints, invents its own restrictions, and alters the scope." I quickly tested dialing effort down, and the problems disappeared. With a complete spec in place, alignment was much higher, and it was "faster, better, and cheaper." That same morning, I told a friend I had accidentally left Sonnet 5.6 on low effort without realizing it, and both the performance and the feel of working with it turned out better than Opus 5.6 on high effort.

From what I have seen over these few days of testing, use high effort when you need the model to charge ahead and explore a direction. Once the plan is locked in and you want it to follow the spec faithfully, switching to low effort makes it much more obedient.

## When You Actually Need to Watch It This Closely

Auditing delegation logs, running a supervisor, and lowering effort are aimed at work where you already have a clear spec and care about strict alignment. If you just want to drop in a one-line prompt and have the AI generate whatever cool thing in one shot, it doesn't make much difference.

Next time an AI hands back something baffling, don't rush to call it dumb. Pull up the conversation logs and check what it actually turned your instructions into before passing them to its helpers.

## Appendix

- The agent tool mentioned in this post is Claude Code; the outer workflow rules correspond to the harness; the automated blocking gate is a Hook, and the tool actually used to inspect written content and block it is JEV.
- The models tested were Claude Opus 5.6 and Sonnet 5.6; effort level corresponds to the effort parameter (low, high, xhigh).
- The external models running on the side to check in every half hour were Astra and Neon.
- The 120 subagents spawned across 4 sessions in a single morning happened because the model treated regular sessions as a Dynamic Workflow; once usage limits are back to normal, setting a concurrency cap on subagents is recommended.

<!--
Source mapping:
- Quote "layer-by-layer tightening": Dec 18 post
- Quote "Imagine writing out a completely clear spec while building something, having it sneak in extra rules mid-execution, and then watching it tell you it didn't pass. What a wonderful feeling.": Dec 20 post
- Numbers "4 sessions" (Appendix: "4 sessions") and "120 subagents" (Appendix: "120 subagents"): Dec 22 comment
- Number "every half hour": Dec 23 post
- Quote "Exactly! Give it a field to cross-check against.": Dec 18 comment
- Quote "limited effect": Dec 20 comment
- Quote "It secretly changes the goals you set, ignores your written constraints, invents its own restrictions, and alters the scope.": Dec 24 post
- Quote "faster, better, and cheaper": Dec 24 post
- Numbers/models "Opus 5.6", "Sonnet 5.6": Dec 22 comment, Dec 23 post, Dec 24 post
-->
