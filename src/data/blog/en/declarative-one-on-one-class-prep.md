---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-18T04:00:00Z
title: How I Prepared a One-on-One AI Class Declaratively, and the Three Methods I Taught
slug: en/declarative-one-on-one-class-prep
featured: false
draft: false
tags:
  - teaching
  - ai-workflow
  - claude-code
description: "No minute-by-minute lesson plan, just what has to be true when class ends. In class: split AI's questions into reversible and irreversible, describe the end state instead of the steps, and let the AI interview you by voice."
---

Don't script a one-on-one AI class minute by minute, and don't script an AI agent step by step. Both come down to the same thing: decide the end state you want, know which mistakes you can take back, and let go of the rest.

In this post I'm opening up how I prepared a 2-hour-17-minute one-on-one AI class held online, and the methods I had my student actually run on his own computer. If you teach one-on-one, you can adapt the declarative prep below for your own lesson plans. If you have no coding background and you're learning to use an AI agent like Claude Code, you can pick any of the three methods and try it today.

## Declarative prep: drop the timetable, write only what must be true when class ends

This student has no coding background. He hadn't had a class in over three months, and on December 13 he booked one on his own, with a single reason: "I want to see what's interesting lately." In earlier classes he had two old habits: clicking OK without looking at what the AI did, and handing the AI tasks without saying what his standard was. On top of that, what came out of the previous two classes leaned too much toward my own system. So I set one rule up front: no demos on my setup. Everything would be done with his conversation history, on his computer.

The prep itself was done declaratively. I had an AI overnight job pull together a first draft covering his old habits and a fallback plan. The next afternoon I talked to the AI and made two cuts:

- **Teach only what's new, not the same old things**: I asked the AI to go through what I'd taught other students over the past month, compare it with what he hadn't learned since his last class on 9/5, and pick three things: the reversible/irreversible split, declarative instructions, and `grilling`, where the AI interviews you instead.
- **Cut the rigid time allocation entirely**: what I actually told the AI was, "Don't write how many minutes for this and how many for that, none of that. Just make it declarative. The end state is that these three things are in place, and that's it."

Tools change so fast now that I stopped teaching which buttons to click in any one tool a long time ago. In one-on-one classes I only aim at three goals: can you let it run automatically, can you run many things in parallel without wearing yourself out, and will it still hold when you switch tools. The prep doesn't say how many minutes go where. It only fixes what must be true when class ends, and the rest I adjust live. The three methods below are what actually came out of the four conversations we opened on his computer that afternoon.

## Method 1: Split the AI's questions into "reversible" and "irreversible," and cut half the interruptions

What wears most people out with an AI agent isn't that it can't do the job. It's that it stops to ask every few steps, until you get fed up and start clicking OK with your eyes closed.

The first conversation we opened in class started with nothing written. I had Claude go through the student's conversation history for the past month, list every point where the AI stopped to ask him for a decision, and sort them into two columns.

The test for sorting isn't "is this hard?" It's **"if this goes wrong, can I take it back?"**

- **Can take it back (reversible)**: let it go ahead and report afterward, as long as you keep the chance to overturn it. Which language to use, which column to add it to, how to change a schedule that doesn't touch the outside world: none of these need to stop and ask you.
- **Can't take it back (irreversible)**: sending things out, touching money, deleting what can't be recovered. These get asked at two moments only, before the work starts and after it's done. Don't interrupt in the middle.

The inventory was striking: over the past month the AI had asked him 600 times, and 300 of those it didn't need to ask at all. He went through the list item by item once that day and wrote it into his rules, so more than half the interruptions are simply gone.

If you want to try it, paste the prompt we used in class straight into your AI (translated from the original Chinese):

```text
I'd like you to look at my conversation history from the past month and pull out every point where you came to me for a decision, or where I gave an instruction, and sort them into types of decisions. Two main groups: reversible and irreversible. Why? Because from now on I want you to go ahead on the reversible ones yourself and report back afterward, so I keep the chance to overturn them. For the irreversible ones, ask me before the work starts, or after it's done. First take inventory and turn it into a decision classification table, and then I'll review which ones are reversible and which are irreversible. Go do it! You can send out several subagents to speed up the inventory, but you have to discuss it with me at the end.
```

## Method 2: Stop micromanaging; use declarative instructions that state only the end state

The second conversation dealt with his scheduled jobs and skills. At first he said honestly, "I get imperative. Declarative, I don't get at all."

The difference fits in one sentence. Imperative means writing out every step, like early self-driving systems with hundreds of thousands of lines of rules: stop at red, slow at yellow, what to do at so many meters behind the car ahead. Declarative states only the end state, "don't crash," and lets a capable enough model find its own way there.

In class I had him give the AI a single declarative instruction, with the goal in four words: "same effect, same cost." Turn off whatever is useless, and decide for yourself how to optimize. No need to watch every step of how it makes the changes. Make the end state and the standard clear, and hand the rest to the model.

## Method 3: When your idea is still fuzzy, talk it through on the mic and let the AI interview you

The third conversation dealt with his knowledge base. He had a picture in his head: his meeting notes live in Obsidian for the AI to read, but he wanted to browse the organized material himself as a web page, by industry and by company. The problem was he couldn't say what that page should finally look like.

A lot of people stuck here force out a long, rambling prompt, get something that feels off, and don't know how to fix it. My fix is a skill called `grilling` that has the AI interview you one question at a time. It doesn't decide for you. It pulls a spec out of the fuzzy wish in your head.

The AI asked more than twenty questions in that conversation, without a single line of code. The way I coached him was simple, three moves:

1. **Talk it through on the mic**: I had him turn on Claude's built-in mic to record, but he spoke directly to me, describing his problem. When he finished, I didn't say anything. I just told him to send the transcribed text as it was. A capable model doesn't need you to agonize over prompt format. Say your wish and the context the way you'd talk to a person, and you give it far more than you would by typing.
2. **Say so when you don't get it**: when a question went over his head, I had him answer straight out, "I don't understand, say it in plain words," or just say what he was most afraid of and what he wanted in the end, and let the model find its way declaratively.
3. **Get to the essence**: when you use grilling, the model easily gets lost in small details. If you've gone back and forth more than two rounds and it still hasn't caught the point, push it out of the box directly: "I think your thinking isn't high-level enough right now. You should be thinking, given the nature of my job and what you know about me, what I actually want to see."

## One last move: have the AI hold up 1,600 past conversations and show what changed in these two hours

To wrap up, I didn't give a summary myself. I had him open a fourth conversation and ask Claude to compare "the four conversations from this afternoon" against "his 1,600 past conversations from November 18 to today," to see how his habits of directing the AI differed.

The contrast was stark:

- When he typed before, it was one short line like "make this a table for me" or "what does this company do?" Only **5%** said why the task mattered, and only **1%** gave the AI any authority.
- This afternoon he was on the mic almost the whole time, laying out what to do, why, what it should look like in the end, and how far the AI was authorized to go, all in one go. Every message gave a reason, and every message gave authority.

Conversation history doesn't lie. It is your real usage habit. If you want to try one thing today, you don't need to do it all. Pick whichever of the three methods you're most willing to try, and when you're done, open a new conversation and ask the AI to compare "this run" with "your past month." You'll see right away where you get stuck.
