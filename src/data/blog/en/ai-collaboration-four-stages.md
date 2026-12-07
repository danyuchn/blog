---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-07T04:00:00Z
title: "Why AI Makes Your Work Messier, and the Four Stages to Fix It"
slug: en/ai-collaboration-four-stages
featured: false
draft: false
tags:
  - ai-workflow
  - ai-education
  - non-engineer
description: 'AI amplifies your existing work habits instead of cleaning them up, so piling on advanced tools before clearing the stage under your feet only multiplies the mess, and four real learner stories show how to get unstuck.'
---

Monday morning, you open a fresh AI chat window and type out your work background from scratch yet again. By the time it spits out a three-page draft, you remember another half-finished version sitting on your phone from last week, plus three half-baked ideas gathering dust on your computer. You are already using AI every single day, yet you feel busier and more scattered than before, and you start wondering if you need to learn more advanced features.

Hold off on signing up for another tool course. I am Dustin. I used to be a GMAT teacher in Bangkok, and now I teach people without a coding background how to work with AI. After coaching plenty of office workers, teachers, and small business owners, I want to give you a blunt diagnosis right upfront: your work is getting messier not because you do not know enough tools, but because you are piling next-level tools on top of yourself before clearing the stage right under your feet.

## AI is an amplifier, not a filter

A lot of people start using AI with a hidden assumption that if a tool is strong enough, it will untangle their messy work for them. The opposite happens. Once AI pushes the cost of doing the work close to zero, it does not filter out your chaos. It scales up whatever work habits you already have.

Worse, bottlenecks do not disappear just because AI moves faster. They get pushed upward through four stages, from bottom to top: Stage 1, still moving data yourself; Stage 2, not having one task running smoothly yet; Stage 3, wanting to check everything yourself; and Stage 4, still tweaking things by gut feel. Here is a hard rule I have seen proven over and over: if you have not cleared the lower stage, tools from the stage above are poison. Behind these four stages sit the four management basics non-programmers actually need to build: separating memory, prioritizing tasks, learning to let go and cut things out, and checking quality with data and test cases.

That is why, when I diagnose a learner's setup, I never start by showing off my screen, my settings, or my little tools. Those setups expire in six months. They are consumables. Handing next-stage tools to someone who is not steady on their current stage only multiplies the mess. Below, you can walk through all four stages, see where you are stuck, and see how four of my learners got past them one step at a time.

[![Four-stage bottleneck map: from bottom to top, what to skip and what to do first at each stage](/blog/assets/posts/ai-collaboration-four-stages/four-stages-map-en.jpg)](/blog/assets/posts/ai-collaboration-four-stages/four-stages-map-en.jpg)

## Stage 1: Still moving data yourself, working as AI's human courier

The clearest sign of this stage is that you explain your background from zero every time you open a new chat, and AI never seems to know who you are. You chat a bit on your work computer, a bit on your home computer, and start another thread on your phone. Each one remembers its own slice, and the second you switch windows, it gets amnesia.

People stuck here usually come asking the wrong questions: how to open multiple windows so AI works in parallel, how to wire up automations, or whether to upgrade to a pricier plan. Those questions sound ambitious, but they point in the wrong direction. While your background context is still scattered across platforms, handoffs are not saved into files, and your own head is still acting as the router, adding more tools just opens more empty shells that do not know you.

Look at one of my learners who runs her own teaching business and you will see what I mean. When she first came to class, she had several AI chats open at once, each remembering different things, a dozen-plus files scattered in a folder, and she had not even turned in the homework from the previous session. She originally planned to work on marketing that day, then changed the topic herself ten minutes into class. She said she liked writing marketing posts herself and only wanted AI to handle publishing them, so she switched the session to organizing all her business files on her computer into one fixed working folder.

The core of that fix is [keeping your memory on your own computer](/blog/posts/en/obsidian-knowledge-base-personal). We merged three separate chats, tidied up her folders, and added a status file spelling out where things stood and what was waiting for her decision, alongside a decision log and a guide file. We also turned on version history so every wrap-up saved a snapshot, letting her roll back to an earlier day if anything broke. Finally, we built a wrap-up trigger: whenever she had to head out mid-chat, she just typed "I'm stepping away," and AI saved her progress. She did all of it herself, answering AI's questions by voice. Before class ended, we tested it on the spot. She opened a brand-new chat and asked what was on her to-do list, and AI read the status file directly and answered. Then she typed "I'm stepping away," and three new snapshots showed up in her version history right away, all staying on her own computer.

So at this stage, stay away from multi-window setups, automation, and pricier plans. Just gather three things into one folder on your own computer: the changing facts about your work, your judgment preferences, and your fixed working rules. You have only cleared this stage when you can switch computers or open a brand-new chat and AI answers with full context without you repeating yourself. Start by asking yourself one question: where does the background info you keep repeating to AI actually live right now?

## Stage 2: Trying to build a whole skyscraper before one task works

The moment you finally stop repeating your background, the bottleneck jumps up one level. At this stage, your desk is covered with ideas and half-finished drafts, yet not a single workflow delivers reliably. Either you hit a permissions wall halfway through, or the scope keeps ballooning until you run out of time to finish.

People stuck here usually ask the wrong questions too: how to write one perfect master rulebook in a single shot, or how to build the entire grand system at once. When you have not even gotten one simple task from start to sign-off reliably, trying to build a huge architecture, or practicing on a brand-new idea you have never done before, just leaves you with a pretty empty shell.

One of my learners, an office worker with no coding background, was a textbook case of piling on scope. He kept expanding what we had agreed on until it turned into a giant website blueprint with five modules, including several pieces we had never even discussed on our call. (Aside from scope creep, I have also worked with another learner who got stuck on quality instead: the work came together, but conflicting rules fought each other and filtered poorly, so the result stayed stuck at 80% and could never go live.)

I emailed the office worker back and drew a hard line around the scope. For this round, we would only build the three things we had actually talked through: pulling and filtering daily news, fetching and cleaning public transaction data, and turning that data into a dashboard for cross-analysis. Everything else was explicitly parked for later. He accepted the boundary and ran with that single track on his own, finishing the first two pieces ahead of class and putting them on a live schedule. When I stepped in to verify, all three modules were live, every page opened cleanly, and the backend showed zero errors. I pulled the official transaction data and recalculated independently, and my numbers differed from his site by less than 1% (record counts differed within 8%, because our exclusion rules were different). On top of that, he went ahead and built an extra spin-off module by himself.

At this stage, do not try to build a grand system, and do not touch brand-new ideas you have never done before. Pick one single task you already know how to do, that repeats every week, and where you can easily tell right from wrong. Put every other idea on ice. Spell out whether you can get the data, whether permissions allow it, and what counts as done right, then run that one track until it delivers reliably. Ask yourself one question first: out of everything you want to try, which task do you already know how to do that would pay off the fastest once it runs smoothly?

## Stage 3: Wanting to check everything yourself, where more speed just crashes you faster

Once you actually get one task running smoothly and your confidence kicks in, the most dangerous stage shows up. The problem here is not that you cannot produce things. You have opened too many tracks and AI moves too fast, so your attention gets shredded and you spend all day chasing approvals.

This is when people start asking how to get different AIs to hand work off to each other, how to keep it running overnight, or how to speed things up even more. When your brakes are broken and the steering wheel is pulling in six directions at once, adding horsepower just takes you from reviewing 50 items a day to 500, and buries you alive.

One of my learners, a teacher juggling several lines of work at the same time, was stuck right here. He told me he wanted to lay eyes on everything himself because he was terrified of missing details, and lately he had slipped into just clicking approve over and over. During our roughly one-hour free consultation, the first thing he asked was how to let AI run overnight on its own and how to manage multiple windows.

Instead of adding capacity for him, I sat him down to tally up his attention budget and lay the whole structure out on the table. We sorted every to-do into three labels: handle myself, small stuff, and let AI handle, with a hard cap of four to five "handle myself" items a day. Next we started [cutting things from the list](/blog/posts/en/weekly-routine-subtraction-review): drop what can be dropped, keep a backup, check back a week later to see if you miss it, and only bring it back if you do. For anything that could not be cut, we set a stop-loss, planted data checkpoints, and agreed on when to check back and which numbers to look at. As for what truly needed his own eyes, we split it cleanly by [whether a mistake can be undone](/blog/posts/en/one-way-door-two-way-door-ai): anything irreversible like money, contracts, passwords, and external commitments stays in his hands, while reversible work runs on its own. That same evening he emailed me back saying the "would I miss it" test clicked immediately. Right after our call he had already started sorting his to-dos, and he realized what he was missing was not more rules, but agreeing upfront on what counts as good work and when to come back and check.

Ask yourself one question right now: if you could only keep at most five decisions a day for yourself, which two of your current tracks will actually pay the bills next year?

## Stage 4: Adjusting by gut feel, until higher volume blows it up

Not many people make it to this stage, but falling into this trap hurts just as much. Here, your workflows are already running, yet you cannot point to where you are overspending or where quality wobbles. Normally you throw the whole job at the most expensive option, glance at the result, figure it looks fine, and wave it through. The moment volume jumps tenfold tomorrow, either your costs or your quality blows up on the spot.

People stuck at Stage 4 usually ask whether they should chase the newest model or stack even more AI assistants on top. The trouble is, they have no records to check answers against and no clear yardstick for quality. Every tweak is a single-shot guess based on how it felt that day. Swapping in a shinier tool at that point is just a new way to gamble.

One of my learners who runs a small brick-and-mortar shop pried open that black box herself. She had already plugged AI into the shop's daily operations, but whether it was doing well, where it was over-policing her, and where wrap-ups fell short were all guesswork. In class, we had AI read back through her past month of conversation logs and measure the real numbers: she asked to wrap up 152 times, and 20% of the time AI never actually wrapped up; auto mode blocked her 103 times, and 70% of those were over-policing. She reviewed AI's proposed fixes one by one, approved them, turned wrap-up into an eight-item handoff checklist by merging two lists into one, and dropped a to-do right into the chat to re-measure seven days later.

Seven days later she sent back the numbers: wrap-ups following the new checklist hit 97.8%; blocks dropped from an average of 22.7 per 100 conversations down to 18.5; and out of the 28 times she was blocked, 23 were genuinely things she needed to handle herself. Once the numbers were sitting on the table, I could finally give her the next round of edits based on facts instead of guesses.

So at this stage, stop chasing the newest tools. Pull 10 to 20 real past cases as a test exam, run your current setup side by side with a lower-cost version, keep 10% as a control group, plant your data checkpoints, pick a review date, and let the numbers decide what stays. Ask yourself one question first: if your volume jumped tenfold tomorrow, what scares you more, your bill blowing up or your quality falling apart?

## Stop adding tools and clear the stage in front of you

The easiest trap to step into when working with AI is never moving too slowly. It is rushing out to buy gear for the next stage before clearing the one right under your feet. Fix the stage that hit closest to home just now, and a lot of the chaos you thought needed pricier tools will disappear on its own without installing a single new thing.

Not sure which stage you are stuck at? The [3-minute AI collaboration check](https://www.agentcrew.cc/checkup) (in Traditional Chinese for now) asks 8 questions about what you actually did in the past two weeks. No jargon and no email needed; it shows where you are stuck and the one step to take this week.

If you want to keep organizing how you work, from starter setup all the way to regular cleanup, pick a post to start with from [this reading path on setting up your AI workflow](/blog/posts/en/harness-complete-guide). Tools expire in six months. The order of these four stages does not.
