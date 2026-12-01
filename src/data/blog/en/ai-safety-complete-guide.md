---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-01T04:00:00Z
title: 'The Complete Guide to AI Safety: A Reading Order for Outbound Guardrails, Privacy, API Keys, and Plugins'
slug: en/ai-safety-complete-guide
featured: false
draft: false
tags:
  - security
  - ai-workflow
  - ai-tools
description: 'I arranged my 6 AI safety posts and 3 videos into a three-stage reading order: guard outbound actions first, keep private data and your screen safe locally, then lock down keys and plugins, with what you take away from each.'
---

Your mouse hovers over "Send" for a second, and it hits you that the Excel file has client national ID numbers and phone numbers in it. Or you ask an AI to reschedule a meeting, and a second later it has already emailed someone who has nothing to do with it. Or you see people recommending a handy AI plugin on social media, copy the command, hit Enter, finish installing it in ten seconds, and only then realize you have no idea what files on your computer it just read.

Many non-programmer office workers, teachers, and small-business owners hold off on handing real work to AI, even when they already know how to write prompts. Real worries get in the way: what if it sends emails on its own, leaks client data, sticks you with charges because someone else used a leaked key, or opens the door to trouble through a bad plugin? You don't have to lock AI out completely to get past that. Start with a clear rule for what to hand off and an approval flow for anything going out, learn to keep sensitive data on your own computer, and build a quick safety check for API keys and plugins.

I reread the 6 posts and 3 videos I put out over the past few months and lined them up in three stages. Later posts never spring a concept on you that earlier ones skipped. Jump straight to whichever spot has you stuck right now:

1. **Worried AI will send emails on its own, mess up important files, email the wrong person, or CC people who shouldn't be there**: Start with post 1 in **Stage 1 (Draw the line before you let go, and guard outbound actions first)**.
2. **Have client lists, contracts, or student records you're afraid to feed to AI, or worried your screen will expose private details during a meeting or recorded lesson**: Start at **Stage 2 (Keep data on your computer: protecting personal info and private files)**.
3. **Use an API key (a dedicated pass that lets software call paid AI services) or often install AI plugins others recommend, and worry someone might use a leaked key on your bill or infect your computer**: Skip straight to **Stage 3 (Protect your API keys and plugins)**.

---

## Stage 1: Draw the line before you let go, and guard outbound actions first

Before touching any tools or settings, draw a clear line in your head and guard the outbound exits where mistakes hurt most. These 2 posts go in order: learn how to judge first, then control what goes out. The first post gives you a two-question test ("Can I undo this, and does it touch anyone outside?") so you know what to hand off and what stays in your drafts folder. The second walks through three real mishaps from the same month to help you build three gates before sending emails or editing calendars.

- [Judging AI Risk on Two Axes: Reversibility × Environment Isolation](/blog/posts/en/ai-risk-judgment-framework): Ask two questions before handing a task over: if it goes wrong, can you undo it within 5 minutes, and does the impact stay on your own computer or reach other people and live systems? Put those two questions on a 2×2 grid, and anything irreversible or external gets a human check. For outbound email, always split the flow into three steps: AI puts the message in Drafts, you review it, and you click Send yourself. You also get a three-stage pace for handing work over, a tip to start by organizing meeting notes on your desktop, and a reminder that official connectors often come with nearly full permissions turned on.
- [Once It Ships, It's Gone: Three Times an Agent Misfired on an External System](/blog/posts/en/agent-external-system-misfires): Three real mishaps from the same month. None of them were AI bugs; each one happened because an outbound gate was missing. A casual "confirmed with him" sent an innocent client two rescheduling emails in a row. Skipping a check on the "Reply All" list nearly sent fee details to 6 people. A placeholder note on a calendar event went straight into a client's inbox along with the invite. You get three gates to check before anything goes out: replace pronouns with full names and ask whenever unsure, read the To and CC lines on every draft before reading the body, and write calendar notes as public messages from the moment you create them.

---

## Stage 2: Keep data on your computer: protecting personal info and private files

Once outbound actions are covered, handle what goes into AI. When a file holds client personal data or internal secrets, relying on luck is a bad plan. Keep sensitive data on your own computer, or swap real personal details for placeholders locally before sending text to a cloud AI. The AI can still organize and rewrite everything using those placeholders, and your computer puts the real details back when the result returns, so real personal data never leaves your machine. These 3 posts go in order (split the work, swap the data, mask the screen): first decide what stays local and what goes to the cloud, then pick up a free local replacement tool built for Taiwan personal data, and finally add a screen mask for screen sharing and recorded lessons.

- [My Local Model Lineup on a Mac mini, Plus Three Bad Habits I'm Owning Up To](/blog/posts/en/local-model-lineup-mac-mini): Take only "Principle 1" from this post. If you only want to save money, staying in the cloud is cheaper (an 8GB RAM computer is plenty for daily work), and privacy is the only real reason to run offline AI. You get a way to draw a privacy line: keep five kinds of work local (data de-identification, cleaning up and adding links to a knowledge base, transcribing sensitive meetings, internal OCR and data cleaning or tagging, plus image, music, and video generation experiments), and send non-sensitive chores to cheap, lightweight cloud models like Gemini Flash. You can draw that line for your own daily tasks tomorrow.
- [PII Guard TW: A De-identification Tool Built for Taiwan](/blog/posts/en/pii-guard-tw): Foreign tools often fail to recognize Taiwan personal data, so grab my free local tool, pii-guard-tw. Open it in your browser to handle Word, Excel, text-based PDFs, and plain text files. It swaps Taiwan national ID numbers, 09 mobile numbers, company tax IDs, account numbers, and Chinese names for safe placeholders on your own machine before sending anything to AI, then restores them automatically when the output comes back. Anything it misses, you can mask by dragging over it with your mouse. The post also includes test results across 16 types of sensitive data, an enhanced mode where a local model checks each suspicious passage three times and only lets it through if all three pass, and three setup steps you can do tomorrow.
- [Two Claude Mods I Built: a Recording Mask and a Warm-Cache Plugin](/blog/posts/en/claude-mods-mask-and-warm-cache): Take the first half of this post, which covers the screen mask tool for that awkward moment when AI flashes a client's name or phone number while you're sharing your screen, livestreaming, or recording a lesson. As AI outputs text, it blacks out suspicious words within 5 milliseconds, then a small local model reviews them within 0.5 seconds and reveals the safe text. Click any black bar to reveal what's underneath, and customize your own lists and rules. It guards your screen from people watching, which is a different job from pii-guard-tw keeping data off the cloud. Right now it's a terminal version, so just ask one quick test question before hitting record to confirm the black bars work.

---

## Stage 3: Protect your API keys and plugins

The first two stages protect your outbound actions and the files in your hands. This final stage protects your access passes and plugins. An API key is a dedicated pass that lets software call paid AI services, with every charge landing on your bill. Even if you never send out a single client file, an unprotected key or a random AI plugin you installed on a whim can still cost you. This 1 post starts with a real bill from a leaked key and malicious package attacks, then gives you a 5-minute safety check to run before installing any plugin, plus the exact order to stop the bleeding if you get hit.

- [Your AI Tools Are Now the Attack Vector: npm and Python Supply-Chain Backdoors, a $1000 Stolen-Key Bill, and a Scan-Before-You-Install SOP](/blog/posts/en/ai-tools-as-attack-vector): Starts with my own Gemini key that had no spending cap: someone else used the leaked key and a bill of about $1,000 landed on my account. From there it covers two waves of malicious package attacks in June 2026 that hit 6,943 computers worldwide and leaked 294,842 credentials. You get a 5-minute prompt you can paste tomorrow to check any AI plugin before installing it, turning 35 to 70 minutes of manual risk checks into a four-level risk rating you can decide on in 30 seconds. You also learn the order of steps that saves you if you get hit: disconnect from the network and clean up first, and rotate your keys last.

---

## Videos

If you prefer watching, these 3 videos line up with Stage 1 and Stage 3 above. The first goes with Stage 1 (task reversibility and when to let go or step in), the second goes with Stage 3 (three things never to do with an API key and a demo of safe storage), and the "when you don't trust it" segment in the third ties back to the outbound checks in Stage 1 and the pre-install checks in Stage 3 (the full episode covers other topics too).

- [Balancing Delegation and Oversight: When to Let Go and When to Step In (Chinese-language video)](https://youtu.be/Gu828cmYrDo)
- [Getting a Gemini API Key: Free Tier, Safe Storage, and a Full Walkthrough (Chinese-language video)](https://youtu.be/7q2jUth57X8)
- [Beginner Essentials: What to Do When You Can't Read It, It Gets Things Wrong, or You Don't Trust It (Chinese-language video)](https://youtu.be/kHfAbOvSgaQ)

Pick whichever of the three stages worries you most right now, open its first post, and change just one small habit at work tomorrow.
