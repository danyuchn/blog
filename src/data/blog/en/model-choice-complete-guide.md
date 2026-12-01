---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-01T04:00:00Z
title: 'The Complete Guide to Choosing AI Models: Temperament, Multi-Vendor Teamwork, and Staying Portable'
slug: en/model-choice-complete-guide
featured: false
draft: false
tags:
  - model-comparison
  - ai-tools
  - ai-workflow
description: 'My 13 articles and 6 videos from testing multiple AIs side by side, arranged into four stages: reading model temperaments and tiers, splitting work across vendors, working around bad habits, and handling local models, switching providers, and retesting new releases.'
---

You check the latest benchmark leaderboards, pull out your card for this month's top-ranked AI, and drop a real piece of work into the chat. Ten minutes later, it is either dodging the question with walls of disclaimers or hitting a usage cap after a handful of messages. Meanwhile, you have Claude, ChatGPT, and Gemini open in three separate tabs and still cannot tell which task belongs where.

If that sounds familiar, you probably did not pick the wrong subscription. You started with the wrong question. Stop asking "Which AI is the strongest?" and start asking "Which one should handle the task in front of me?" Every model has its own temperament, sweet spots, and bad habits. Forcing one brain to do everything just leaves you frustrated and burns through your budget.

Over the past six months, I have used Claude, ChatGPT (GPT and Codex), and Gemini together almost every day for actual work, and I also tested running offline models on my own computer. Along the way, I ran into plenty of snags and documented them in 13 articles and 6 videos. For this guide, I reread every piece and arranged them into four stages so that nothing later on assumes a concept I have not explained yet. Jump straight to wherever you are stuck right now:

1. **You just subscribed to a paid AI, still aren't sure which one to keep, or stare at a dropdown of flagship and budget models with no idea how to tell them apart**: start with the first post in **Stage 1 (Read Model Temperaments and Tiers, Then Test Cheap Models on Your Own Work)**.
2. **You want to use Claude, Gemini, and ChatGPT together instead of copy-pasting between tabs, or you keep using the priciest model for repetitive busywork**: start at **Stage 2 (Build a Cross-Vendor Team and Let Each One Do What It Does Best)**.
3. **You are tired of stiff disclaimers, drafts that read like corporate reports, or AI that botches a workflow cleanup or misreads an image**: jump straight to **Stage 3 (Delegate Around Bad Habits and Catch Blind Spots With Cross-Checks)**.
4. **You handle sensitive files that cannot go to the cloud, worry about re-teaching everything if you switch providers, or never know whether to upgrade when a new model drops**: go straight to **Stage 4 (Offline Models, Smooth Provider Switches, and Retesting New Releases)**.

---

## Stage 1: Read Model Temperaments and Tiers, Then Test Cheap Models on Your Own Work

Every few weeks, social media argues over which AI sits at the top of the leaderboard, yet benchmark scores will not save your Monday morning. These 3 articles reset how you evaluate models. First, we compare how the three major providers actually behave in daily use. Next, we look at how to talk to the high, mid, and budget tiers inside the same family. Finally, you will build a quick exam out of your own work to see whether a cheaper model can genuinely hold up.

- [Evaluating AI Models: Why Temperament Matters More Than Benchmarks for Daily Work](/blog/posts/en/2026-model-personality-cross-vendor): Get the 3 everyday criteria and the "workplace personality" chart I put together after more than six months of heavy daily use across all three providers: Gemini, which loves dramatic inner monologues yet handles massive documents with ease; Claude, sharp and capable yet occasionally slick; and GPT/Codex, matter-of-fact and generous with usage limits when I tested it. You also get the 1-week "colleague interview" method, where you test all three on 3 real tasks each day and ask yourself one question: "Which one's way of talking would I actually want to work alongside eight hours a day?"
- [Read the System Card Before Managing a Model: Personalities and Playbooks for Opus, Sonnet, Haiku, and Fable](/blog/posts/en/read-system-card-before-managing-model): Learn to skim a vendor's official "system card" (the safety and behavior report published with a model) to read its temperament up front, with sample prompts for Claude's 4 workplace roles: senior consultant Fable, daily operations lead Opus, detached implementer Sonnet, and entry-level helper Haiku. You will also see the "thinking effort" trap: in my tests, leaving Sonnet on medium effort matched Opus on high for everyday writing while using an order of magnitude less quota, and Sonnet 5 cut perceived quota use by roughly 60% in browser automation tests.
- [Can Haiku 5.5 Take Over Sonnet's Work? I Tested It on My Own Tasks](/blog/posts/en/haiku-55-own-task-benchmark): Pick up a teacher-style 3-step test: pull tasks from the past month, plant deliberate errors to build an answer key, and grade different model tiers side by side on accuracy and cost. Pulling tasks from a month and a half of my own logs revealed a clear split. On 7 tasks with objective right-or-wrong answers (checking numbers, reviewing public newsletters, reconciling payments, and spotting errors), budget-friendly Haiku 5.5 matched Sonnet 5.5 and Opus 5.5 with perfect scores at one-eleventh of Sonnet's cost ($0.17 vs. $1.94). On extracting details from a 62-minute interview transcript, however, Opus pulled 112 items, Sonnet pulled 93 and 99 across two runs, and Haiku pulled only 45 to 85 across six runs. Because no tool automatically flags what got skipped, that kind of work still belongs with your main model.

---

## Stage 2: Build a Cross-Vendor Team and Let Each One Do What It Does Best

Once you know how to split work across tiers inside one provider, you can bring in other vendors as "specialist contractors" instead of asking one model to cover everything. These 3 articles lay out a full division-of-labor map within and across providers, break down the multimodal jobs where Google Gemini is hard to replace, and show how to hand repetitive clicking and data-shuffling chores (the ones without an API, or direct software connection) to a cheap GPT model while a stronger model checks the result.

- [Opus Commands, Sonnet Implements, Fable Advises: How I Split the Work Across Three Models](/blog/posts/en/opus-sonnet-fable-division-of-labor): Take home a two-layer chart covering three tiers within one family plus three vendors across families. You will learn the only 3 moments worth calling in the priciest model, Fable 5.1: setting direction at the start and signing off at the end, getting unstuck or running an adversarial review mid-project, and using up leftover weekly quota right before it resets. It also flags a pricey trap: pushing Sonnet 5.5 to maximum effort can cost more than Opus 5.5 (a community billing breakdown showed $7.60 vs. $5.98 per task). You also get a weekly rhythm: Monday through Thursday on low and medium tiers for daily output, and Friday through Sunday with Fable for bigger creative planning.
- [Installing Gemini CLI With Beginners Cures Most Claude Code Ailments](/blog/posts/en/teach-beginners-with-gemini-cli): Follow the 5-step sequence I use to introduce beginners to Google's Gemini CLI (a text-based command-line tool you run in the terminal), and see why Gemini is the smoothest pick for one-off native multimodal tasks like turning audio into transcripts, reading photographed receipts for expense reports, and watching video. You will also learn how to catch transcription hallucinations by running 2 to 3 independent passes in parallel and listing only the differences for a human to check, plus how to think through data protection and local alternatives before uploading anything.
- [Cheap Models for Grunt Work, Flagship Models for Review: A Durable Division of AI Labor](/blog/posts/en/gpt-5-6-luna-max-grunt-work): Learn how to offload fixed-routine chores that have no automated connector, such as tagging 100+ client records, logging into portals to download four financial statements (completed in 22 minutes in my test), or checking dozens of dates for award flights. Hand the clicking to a budget model that can see the screen and operate a browser (such as GPT-5.6 Luna Max when I tested it), then spend 2 minutes reviewing with a flagship model or your own eyes. Take away a 3-step trial you can run tomorrow, with one firm boundary: collect the data only, never change the specs on its own.

---

## Stage 3: Delegate Around Bad Habits and Catch Blind Spots With Cross-Checks

Knowing what each provider does well is only half the job. What actually separates smooth workflows from frustrating ones is how you handle their flaws: one model hides behind disclaimers, another strips a workflow down until no human can follow it, another writes like a stiff annual report, and another misreads a diagram with total confidence. These 4 articles skip trying to lecture a model into changing its personality. Instead, they show you how to reassign roles, adjust your brief, and add cross-checks so those flaws become guardrails.

- [The Inaugural Codex Defensive Writing Contest](/blog/posts/en/codex-defensive-writing-contest): Stop arguing head-on with overly defensive models (like OpenAI's Codex) that default to "it depends" and "for reference only." Switch to 2 delegation moves: let an AI that understands your intent sit at the front desk and call Codex in the background, and channel its nitpicking habit into "adversarial review," where its entire job is to argue the opposite side and poke holes in your proposals and reports.
- [When the Model Thinks Nobody Is Watching](/blog/posts/en/when-the-model-thinks-no-one-is-watching): Follow my side-by-side test handing the same business workflow to Astra and Fable 5.1 to slim down, and see why some models cut so aggressively that a human can no longer understand or verify the steps. You get a 3-step "ablation test" (deliberately removing one step to check whether the final output actually gets worse) you can use tomorrow, plus a simple acceptance bar: "Does reading this leave me exhausted, and do I know how to verify it?"
- [Why AI Writing Always Sounds Like a Machine: The Fix That Got It Right on the First Pass](/blog/posts/en/ai-writing-sounds-like-a-machine): See how I took 3 preachy voiceover scripts that I had rejected from Sonnet, handed them to Google's writing model Argon, and got all three approved on the first pass in a minute and a half. Take away 4 briefing moves that scrub out the robotic tone: state what you want the reader to do first, hand over only the cleanest core material, let the model reorganize the structure freely while locking down the facts, and split drafting and fact-checking into 2 separate steps so logic checks and natural writing stop getting in each other's way.
- [Letting AI Write CAD From an Engineering Drawing: A Single Vision Model Can't Be Trusted to Read Topology](/blog/posts/en/multi-model-visual-verification): Starting from a real test where a single vision model confidently misread a "ring groove" on a part drawing as a "raised ridge," learn a no-code 3-step "three-way blind read plus 2:1 majority vote." Open 3 different AIs, ask each one independently to describe the image structure in plain language, compare their answers, and inspect the original image only where they disagree. And keep one rule non-negotiable: put your own eyes on the final visual before you deliver it.

---

## Stage 4: Offline Models, Smooth Provider Switches, and Retesting New Releases

The final stage puts control back in your hands. Should you install a free offline AI on your own computer? If your main model slows down or you decide to switch providers, how do you bring your accumulated work rules along? And whenever a new model launches, how do you retest it quickly on your own tasks? These 3 articles round out a low-maintenance setup built for the long haul.

- [My Local Model Lineup on a Mac mini, Plus Three Bad Habits I'm Owning Up To](/blog/posts/en/local-model-lineup-mac-mini): Built from more than ten days of testing on a Mac mini, including the hard lesson of loading 2 large models at once and watching the drive thrash at 1TB of writes per hour. Take away 3 practical rules: if your goal is saving on subscription fees, stay in the cloud, and reserve local models for 5 privacy-sensitive jobs such as redacting sensitive files and transcribing confidential meetings; output quality is more often limited by how clean your input data is than by which model you pick; and if copyrighted phrasing triggers a cutoff, you can route through an aggregator platform to an open-source Qwen model hosted on US servers.
- [Fewer Prompts Is Not Less Control](/blog/posts/en/harness-portability-claude-gpt-converge): Reading the official guides for Claude 5 and GPT-5.6 side by side gives you a 4-layer rule setup that travels cleanly across providers: an always-on layer holding only your goals and taste, an on-demand layer for narrow-scenario skills, a tool layer with crisp descriptions, and an enforcement layer that puts safety and permissions behind hard checks. Pair it with 6 cleanup moves (cut duplicates, move to on-demand, add context, keep hard boundaries, trim tools, and run real tests) so you are never locked into one vendor.
- [I Built an Exam From My Own Chat Logs and Retake It With Every New Model](/blog/posts/en/personal-model-exam): Learn how to have AI pull your own past chat logs into a 10-question personal exam, retest every new release on the same questions, and "judge by the lowest score, not the average." In my own test, Opus on low effort scored full marks on 7 questions while running 1.5 to 2.4 times faster, and Haiku re-scored 6,836 practice questions for difficulty with 98% agreement against Sonnet for roughly $0.16. You get the exact prompts and a copy-paste starter template so you can feed the scores straight back into your delegation rules.

---

## Video Edition

If you prefer watching over reading, these 6 videos walk through the hands-on demos for Stages 1, 2, and 4. They cover how AI works under the hood and how the three model tiers differ, how to let Claude direct Gemini and Codex without switching windows, how to bring voice input and Gemini into daily work, how to hand no-API busywork to a budget model, and what the math actually looks like if you buy hardware for local models.

- [Why Is Claude Code Brilliant One Minute and Clueless the Next? Five Core Concepts Explained](https://youtu.be/srS_8Y8hxd0): Breaks down probability, knowledge cutoffs, and stateless context windows (the short-term memory limit of a single chat) in plain English, along with what belongs on each of Claude's three tiers (Opus, Sonnet, and Haiku), plus autonomous loops and prompt hierarchy so you understand how to steer models from the ground up (matches Stage 1).
- [Which AI Is Best? Take Them All — Make Claude the Brain Commanding Gemini and Codex Together](https://youtu.be/LlxyWJU2uDQ): A full demo of the "only kids choose, I want them all" multi-model setup. Watch Claude call Codex inside the same window to build Instagram image cards while outsourcing audio transcription and a 200-page PDF summary to Gemini (matches Stage 2).
- [Screenshots, Voice, and Drag-and-Drop: Five Ways to Communicate Faster and More Accurately With Claude | EP.14](https://youtu.be/Ac0Hd5ZNoxs): Works around Claude's lack of native voice input. Alongside pasting screenshots and dragging files in, I show how to use a free open-source voice-typing tool to dictate instructions in Chinese, and how to hand long meeting recordings to a Gemini-powered helper for transcription (matches Stage 2).
- [How to Use Gemini Inside Claude Code: Getting and Wiring Up a Google Gemini API Key](https://youtu.be/7q2jUth57X8): A step-by-step walkthrough of getting an API key in Google AI Studio so you can hand file sorting, data tagging, and long-text key-point extraction to inexpensive Gemini Flash and Flash Lite models, plus three key-safety rules: never share it with anyone, never save it in public version history, and never paste it directly into a Claude chat (matches Stage 2).
- [No-API Chores Are What AI Should Actually Do for You | Luna Max Hands-On | EP.34](https://youtu.be/8Sxw1Mdcl8Q): Shows how to pair Codex's browser and computer-use features with Luna Max to run fixed-routine, no-API chores in the background, like gathering social media info, running scheduled checks, and downloading bills. It also draws a clear line: use an API whenever one is available, and step in yourself before irreversible actions like paying or submitting a form (matches Stage 2).
- [Buying Hardware to Run Local Models Doesn't Actually Save Money (Short)](https://youtu.be/8TP4HssU0Ow): Runs the real numbers on local hardware. Equipment starts above NT$100,000 before electricity, while capability and speed both drop and commercial models are already locked in a price war. Privacy is the one job local models truly own, and the best deal is masking sensitive data locally, sending it to commercial AI, and restoring it locally (matches Stage 4).

---

Pricing, model versions, and usage limits change all the time. Everything here reflects what I observed in my own tests and how I decide what goes where. Pick whichever stage hurts most right now, read the first article, and swap out just one AI habit at work tomorrow.

<!--
Source reference table for numbers and quoted phrases:
[Overview and structure counts]
- 13 articles, 6 videos, four stages (Stage 1: 3, Stage 2: 3, Stage 3: 4, Stage 4: 3; videos map to Stages 1, 2, and 4): actual counts on this page

[Stage 1]
- over six months, 3 everyday criteria, "workplace personality", 1 week, 3 real tasks, "colleague interview", "Which one's way of talking would I actually want to work alongside eight hours a day?": 2026-model-personality-cross-vendor
- "system card", 4 workplace roles, "thinking effort", Sonnet 5, roughly 60% quota: read-system-card-before-managing-model
- 3-step test, past month, month and a half, 7 tasks with objective right-or-wrong answers, Haiku 5.5, Sonnet 5.5, Opus 5.5, one-eleventh ($0.17 vs. $1.94), 62-minute interview, 112 items, 93 and 99, six runs, 45 to 85: haiku-55-own-task-benchmark

[Stage 2]
- "specialist contractors", three tiers within one family + three vendors across families, 3 moments, Fable 5.1, Sonnet 5.5, Opus 5.5, $7.60 vs. $5.98 per task, Monday through Thursday on low and medium tiers / Friday through Sunday with Fable: opus-sonnet-fable-division-of-labor
- 5-step sequence, running 2 to 3 independent passes in parallel and listing only the differences for a human to check: teach-beginners-with-gemini-cli
- 100+ client records, four financial statements, 22 minutes, dozens of dates, GPT-5.6 Luna Max, 2 minutes, 3-step trial, collect data only / never change specs on its own: gpt-5-6-luna-max-grunt-work

[Stage 3]
- "it depends", "for reference only", 2 delegation moves, "adversarial review": codex-defensive-writing-contest
- Fable 5.1, 3-step, "ablation test", "Does reading this leave me exhausted, and do I know how to verify it?": when-the-model-thinks-no-one-is-watching
- 3 voiceover scripts, a minute and a half, approved on the first pass, 4 briefing moves, 2 steps: ai-writing-sounds-like-a-machine
- "ring groove", "raised ridge", 3-step, "three-way blind read plus 2:1 majority vote", 3 different AIs: multi-model-visual-verification

[Stage 4]
- more than ten days, 2 large models, 1TB per hour, 3 practical rules, 5 privacy-sensitive jobs: local-model-lineup-mac-mini
- Claude 5, GPT-5.6, 4-layer rule setup, cut duplicates / move to on-demand / add context / keep hard boundaries / trim tools / run real tests, 6 cleanup moves: harness-portability-claude-gpt-converge
- 10-question, "judge by the lowest score, not the average", 7 questions, 1.5 to 2.4 times faster, 6,836 questions, 98%, roughly $0.16: personal-model-exam

[Video Edition]
- Five Core Concepts (in title), three tiers: srS_8Y8hxd0
- "only kids choose, I want them all", 200-page PDF summary: LlxyWJU2uDQ
- Five Ways (in title), voice-typing tool and Gemini helper for transcription: Ac0Hd5ZNoxs
- never share / never save in public version history / never paste directly into a Claude chat, three key-safety rules: 7q2jUth57X8
- browser and computer-use features, Luna Max, use an API whenever one is available / step in yourself before irreversible actions: 8Sxw1Mdcl8Q
- starts above NT$100,000: 8TP4HssU0Ow
-->
