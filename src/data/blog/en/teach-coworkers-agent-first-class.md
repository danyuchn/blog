---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-25T03:10:00Z
title: "Teaching Coworkers AI Agents: Keep the Lecture Under Ten Minutes and Run Hands-On"
slug: en/teach-coworkers-agent-first-class
featured: false
draft: false
tags:
  - teaching
  - ai-workflow
  - ai-education
description: 'Comfortable with AI agents yourself, but worried coworkers will get stuck the moment they try? Keep the lecture under ten minutes and walk four or five teammates through one full loop on repetitive work.'
---

You already use an AI agent (an AI assistant that reads files on your computer and gets work done directly) smoothly on your own, and you want to teach coworkers in your department, except you're not sure how. Most people are really asking the same thing: how do you get an agent to produce reliable output and gradually hand work over to it?

There's a wide gap between chatting with AI and letting it take over real work. "Following along in class is one thing; sitting down to do it at home is another." A demo looks perfect in class, yet the second people try it on their own, all kinds of side issues pop up. They end up telling themselves, "I'll mess with it when I have time," and then forget about it. Most one-shot demos are just something you watch and move on from. In real work, nobody gets it done in one shot every time.

After nearly a year of figuring this out, I landed on a way to teach the first session of a small online corporate AI class: keep the lecture under 10 minutes, and spend the rest of the time having everyone run a full loop on repetitive work they already do. If you want to bring this to your own department, you can lift this setup directly.

## Set Three Conditions Before Class

Before opening a session, cap the group at 4 to 5 people, ideally from the same department. Keeping the group small lets you stay on top of everyone in the room, keep the pace tight, and make sure nobody falls behind.

Limit the task to repetitive work each person already does on a regular basis—no wish-list projects they've never done before. Ask everyone to put all the files they use for that task into one folder, without organizing them. Leave the files as they are, and start class with real materials right away.

## Ten-Minute Lecture: Cover Only Two Things

Once class starts, keep the lecture strictly under 10 minutes. You only need to cover two things: first, how an agent differs from chat-based AI; second, the four-part structure for giving AI instructions: context, end goal, boundaries, and delegation boundaries (which decisions it can make on its own and which ones require asking first).

I now split my online classes 20% lecture and 80% interaction. I don't measure success by how much material I get through. The whole point is "how to reach the end state," helping people improvise as they actually use it.

I tried an experiment in class once. A student was telling me about something they wanted AI to pull off, had no idea where to start, and rambled on about it. While they talked, I quietly turned on live voice transcription to capture their words as text. Once they finished, I pasted what they'd just said straight into the AI chat on their computer without a word, and asked them to watch and answer the system's follow-up questions by voice. The task finished, and the student sat there speechless.

Standing up front answering "How do I do this?" or "How does this tool work?" has no real value. Tools change, and AI can do the steps—there's no place for you in between. So now, when a student asks "How do I get this done?", I ignore the question most of the time and ask three higher-level ones instead: "How do you define the end state you want to see?" "What are your delegation boundaries?" "Between where you are now and what you want, what dimensions of understanding are you still missing?" Models are good at going along with you and giving in, not at pulling you out of your own assumptions. When you teach coworkers, your job is to help them unpack those questions and see the "unknown unknowns." That's your value in the room. Leave the execution to AI.

## Rotate Through Hands-On Practice: Voice Prompts and Automated Verification

Once the 10 minutes are up, go straight into hands-on work for the rest of the session. Ask the first coworker to turn on their voice-transcription mic, and run a one-on-one interview to draw out the four-part structure in their own words. Send the transcript as-is, with zero editing. Then have them dictate a second task on their own by voice, and while the system runs, move right on to the next person.

By the time you loop back to the first person, their first result is already out. Don't have them review it by hand. Have them set the acceptance criteria instead, and let a subagent (a separate helper the agent spins up) and a script check the work and attach evidence.

If someone gets stuck along the way, keep using a one-on-one interview to draw out more context and where they're blocked, and send that raw transcript straight to the agent as well. Usually, the second round fixes it.

## Package It Into a Manual, Then Schedule It

Once verification passes, have the coworker tell the agent to package what just worked into a skill (an operating manual written for the agent that saves the workflow you just got working). While it's being generated, ask them to pull a second, separate set of work data.

When the manual comes back, open it and walk them through what's in it, pointing out that everything they just figured out is right there. Then open a brand-new conversation and run it on the new data, so they feel the moment a single line of instruction produces the result.

By the end, everyone has their own skill in hand. Ask when during the week they need to do this task, and show them how to set up a schedule in one sentence (agreeing on a time with the agent so it starts automatically every week). In one class, everyone completes a full loop through real practice.

## Keep the Habit Going After Class

Before wrapping up, give a quick word of encouragement, recap the day's milestones, and assign two pieces of homework: watch the schedule run successfully once, and hand at least one task a day to AI so new conversations keep accumulating. After class, turn the full transcript into class notes and send them to everyone, telling them that whenever they hit a snag later, they can feed the notes to AI and the problem will get sorted out. Once those personal conversation logs build up, the next class can grow each person's custom work setup straight out of them.

You already use an agent comfortably. Grab 4 to 5 coworkers from your department this week and take them through this first session.

## Appendix

- In my classes, the AI agent tool mentioned in this post is Claude Code.
- In the classroom experiment, the tool that guided the student through follow-up questions by voice was the Grill skill paired with live voice transcription.
- The custom work setup grown from each participant's conversation logs in the next session corresponds to `CLAUDE.md` in Claude Code.

<!--
Quote sources:
- "Following along in class is one thing; sitting down to do it at home is another.": Dec 22 post
- "I'll mess with it when I have time": Dec 22 post
- "how to reach the end state": Dec 22 post
- "How do I do this?": Dec 18 post
- "How does this tool work?": Dec 18 post
- "How do I get this done?": Dec 18 post
- "How do you define the end state you want to see?": Dec 18 post
- "What are your delegation boundaries?": Dec 18 post
- "Between where you are now and what you want, what dimensions of understanding are you still missing?": Dec 18 post
- "unknown unknowns": Dec 18 post

Number sources:
- nearly a year: Dec 22 post ("After nearly a year of figuring this out")
- 10 minutes: Dec 22 post (step 4, keeping the lecture under 10 minutes)
- three conditions: corresponds to steps 1, 2, and 3 of the Dec 22 post
- 4 to 5 people: Dec 22 post (step 1, capping group size at 4-5)
- two things: corresponds to step 4 of the Dec 22 post (difference between agents and chat-based AI, four-part prompt structure)
- four-part structure: Dec 22 post (step 4, four-part prompt structure)
- 20% lecture, 80% interaction: Dec 22 post ("20% lecture, 80% interaction")
- three higher-level questions: corresponds to the three questions listed in the Dec 18 post
- one-on-one (interview): Dec 22 post (steps 5 and 8, "1v1 interview")
- second task: Dec 22 post (step 6, dictating a second task by voice on their own)
- first person / first result: Dec 22 post (step 7, returning to the first person once their result is out)
- second round: Dec 22 post (step 8, usually fixed by the second round)
- second set of work data: Dec 22 post (step 9, a separate second dataset)
- single line of instruction: Dec 22 post (step 10, the moment a single line produces the result)
- every week / one sentence: Dec 22 comment (step 11, asking when during the week they need to do it and setting up a schedule in one sentence)
- two pieces of homework / once / one task: Dec 22 comment (step 13, watching the schedule run once, handing at least one task a day to AI)
-->
