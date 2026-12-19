---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-19T06:00:00Z
title: 'Write Only the End State: A Two-Hour AI Workshop Where Students at Very Different Levels All Finished Six Stations'
slug: en/declarative-workshop-end-state-prep
featured: false
draft: false
tags:
  - teaching
  - ai-workflow
  - claude-code
description: 'When teaching students at very different levels, don''t script how to teach, only what has to be true when each station ends. In class: let AI read a month of your history to find blind spots, put irreversible actions behind code gates checked by replaying past logs, and switch to declarative instructions.'
---

When you teach a group of people at different levels to use AI, don't write how to teach them. Write only what has to be true when each station ends, and let the AI guide each person at their own level. Giving instructions to AI as a student works the exact same way.

At 10 a.m. on December 19, a two-hour online workshop started with a few students on screen who were at very different levels. One had just downloaded the tool the week before and barely had any chat history on their computer. Another was already running three AI tools side by side every day.

If you've ever taught a class, you know this is the hardest mix to handle. With a traditional step-by-step lesson plan, go into too much detail and experienced users zone out; move too fast and beginners fall behind. In this two-hour class, though, I only lectured for about 24 minutes. The rest of the time ran on the students' own computers. Before we wrapped up, I looked around at everyone's screens and said, "Everyone actually finished the entire workflow."

This post is for two kinds of people. If you teach courses or run workshops, you can take the "end-state only" prep method below and adapt it for your own lesson plans. If you have no coding background and you're learning to use an AI tool like Claude Code, you can pick one of the three methods that follow and try it on your own computer today.

## Prep with only the end state: don't script the teaching, let AI adapt to each student

When I started prepping on December 13, the first thing I asked the AI was, "I really don't stick to a syllabus when I teach... I'm wondering if a syllabus can be managed by outcomes instead. Do you think that's possible?"

Three days later, after reading through the students' backgrounds, I scrapped the original plan and rebuilt the whole class as a six-station workshop pack that students install on their own computers. The biggest difference from a traditional lesson plan was that I left out the teaching steps on purpose. My instruction to the AI was blunt:

> Define the end state of each stage declaratively whenever possible, and only attach references or imperative steps for reusable tools.
> Each station's output should also be declarative, leaving the model free to choose how to guide the user.
> (translated from Chinese)

In plain words: across all six stations, I only specified what had to be true on screen when a station finished. How to question the student, what examples to use, and how deep to go were all left to the AI on each student's computer to judge for that person. I added only one hard rule: "Stop at every station so the student can see the result. The point is to show them, in plain language, what will get better going forward."

That same day I ran through the entire workshop pack once from start to finish, fixed 4 issues, and went live with it on December 19.

It went smoother than I expected. Because each student's AI moved at their pace, beginners weren't dragged along and heavy users didn't sit around waiting. My role shifted from talking nonstop at the front to having students take turns sharing their screens, looking at whichever station they were on, and adding an angle they hadn't thought of. When the two hours were up, everyone had made it through all six stations.

Once you stop writing a script for the AI, it can actually handle people at completely different levels at the same time. The three methods the students practiced in class follow the exact same logic.

## Method 1: Stop guessing why AI feels off; let it read a month of your history

A lot of people get frustrated with AI and can't put their finger on why. They just feel like "it's been getting dumber lately."

Station 1 was called "See Yourself." Instead of having people guess, I had the AI on each student's computer scan their conversation history from the past month (read locally only, never leaving their machine). It did just two things: pull out their exact words where they had corrected the AI on the same issue multiple times, and place a few of their key ratios side by side with mine, narrowing the findings down to three to five blind spots.

Once the evidence was laid out, it was stark:

- One student who had only started using it recently had to interrupt the AI 5 times per 100 messages (for me it's under 1). The logs caught them saying "tell me the plan first and wait for my go-ahead" three times, because the AI kept jumping ahead and changing things before they confirmed.
- Another student who used it heavily had to interrupt 3.8 times per 100 messages, and had told it "get to the point, stop sucking up to me" more than a dozen times. Worse yet, they were complaining that the AI asked about every small thing while also telling it to propose a plan before acting. Their own rules were fighting each other.

After the AI listed their blind spots one by one, I asked if they wanted to add anything. They looked at the screen and said, "Nothing to add. It nailed me."

You don't have to guess where you and your AI aren't clicking. The past month of chat history is already sitting on your computer. Let the AI dig through it, and it will point out what keeps annoying you using your own words.

## Method 2: Separate reversible from irreversible, put hard lines behind code gates, and replay past logs

Once the blind spots are out in the open, the most common complaint comes down to one thing: the AI either stops to ask every few steps until you lose your mind, or doesn't ask at all and breaks something.

The fix isn't writing more rules. It's splitting every decision into two buckets using a single test. The test isn't "is this hard?" It's **"if this goes wrong, can I take it back?"**

- **Two-way doors (reversible)**: things you can undo if they go wrong. Put these in your working instructions, authorize the AI to finish the job, report afterward, and leave a way to roll back. Don't stop in the middle to ask.
- **One-way doors (irreversible)**: sending emails out, publishing live, spending money, deleting data, changing permissions. For these, it has to stop and wait for your explicit go-ahead.

Writing one-way doors into text rules isn't enough, though. Text rules only try to persuade the AI, and over a long conversation it will still forget. Anything you truly can't take back needs a code gate standing right at the door. The moment it spots a dangerous command, the program blocks it and asks you, without waiting for the AI to think.

More importantly, once the gate is installed, you don't just leave it there and hope for the best. You **replay your past 30 days of conversation history through it right away** to check two things: did it catch what it should have caught, and how many times a normal day would it interrupt you?

Here is what happened when a few students ran the replay in class:

- One student had run 576 commands over the past 30 days. The replay blocked only 2 of them, and both were genuinely dangerous actions.
- Another student's gate caught 20 commands over the past 30 days, less than once a day on average. Daily work stayed uninterrupted, and every single catch was a one-way door they had just confirmed.
- A third student's first version of the gate was too strict. The replay caught the false alarms right away, and they fixed it on the spot.

Letting go of the wheel with AI has never been about trusting the model not to make mistakes. It's about this setup: let it run on what can be undone, hand what can't be undone to code, and check against your own history that it won't nag you for nothing.

## Method 3: Stop writing steps; use declarative instructions to state the standard in your head

The first two methods clean up your rules, but when it's time to hand off a real task, most people still slip right back into micromanaging.

In class I used driving as an example. With a clueless driver, you have to call out "turn left in 500 meters, then turn right at that street." With a sharp, experienced driver, you just name the destination: "Take me to 101." Dictating every step is imperative. Stating only what must be true at the end is declarative.

For the hands-on exercise, I asked one student to turn on their mic and practice giving a declarative brief for a weekly client report. They spoke it all out in one go: use a fixed weekly format, give the AI access to email and chat history, match their tone and examples, and ask them to review before sending. When they sent it, the AI broke the prompt straight into seven steps on screen.

After listening, I told them straight out: that's textbook imperative. Run it that way and the AI will turn something in, sure, but the output will drift every time and you'll have to babysit it every week. I asked them back: "What do you actually want to see?"

Right away they named two concrete things: the performance numbers have to be right, and it has to read like they wrote it themselves, without sounding like AI.

I called it out directly: **"If you run it with the workflow you just described, your standards stay inside your head. The AI will never know them."**

To get AI to actually deliver to your standard, you only need to make four things clear when you give an instruction:

1. **Context**: what's going on right now, and why this task matters.
2. **End state**: what must be true when it's done, and what counts as meeting the bar.
3. **Boundaries**: what it can touch, and which red lines it must not cross.
4. **Authority**: within the two-way doors, tell it explicitly to go all the way to the finish line and report back afterward, instead of stopping to ask.

Below is the exact demo prompt I spoke live on the mic that day and pasted into the chat for students to copy into their AI (with transcription typos cleaned up, translated from Chinese). You don't need to copy the task itself. Just look at how I lay out all four things in plain speech in one go (context, end state, boundaries, and authority), and apply that structure to your own work:

```text
Thanks for helping with this, but I want you to follow this instruction I'm giving you. Let me state the end state I want to reach. As you can see, I have a bunch of Personal Agents, and I also have Coding Agents, the ones I just mentioned: Codex, Claude Code, and Anti-Gravity.

I want my entire current harness to have a single source of truth in one place going forward, and everything else should be a mirror of that place, or an equivalent translation of it. That way it's easy for me to maintain later, instead of us maintaining separate copies in multiple places.

That's the end state I want. How do you show it meets the bar? You have to replay my past conversation history against it and confirm we've reached equivalence before it counts as done. These changes are basically all two-way doors, so I'm authorizing you to go ahead and work toward the end state I just declared without stopping to check with me along the way. Just remember, I'm giving you full autonomy, and there's only one goal: reach the end state I just stated. One reminder too: each tool's config format changes all the time, so you need to look up the official docs online for each one to figure out how to achieve equivalence and translation.
```

Looking back at the whole two-hour workshop, teaching a room of students at different levels and directing an AI on your computer come down to the same thing: stop micromanaging every step, state the end state clearly, lock down the irreversible red lines, and let go of the rest. Pick whichever of the three methods above hits closest to home and try it today. You'll feel the difference right away.
