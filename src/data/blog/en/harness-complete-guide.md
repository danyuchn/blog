---
author: Dustin Yuchen Teng
pubDatetime: 2026-11-28T04:00:00Z
modDatetime: 2026-12-01T04:00:00Z
title: "The Complete Guide to Setting Up Your AI Workspace: A Reading Order from Basics to Cleanup"
slug: en/harness-complete-guide
featured: false
draft: false
tags:
  - claude-code
  - harness
  - ai-workflow
description: 'My posts and videos on setting up AI for daily work, put in one reading order: basics first, then building your rules, then learning to cut back.'
---

After a few months of working with AI, most people hit the same string of problems. It drifts the longer you talk, it repeats the same mistakes, the rules keep growing, and when a new model arrives you cannot tell which ones to remove. I put the posts and videos I have written on this into one route, so you can read in order instead of digging through the archive.

How to read: if this is your first time, start at the top. If you already have your own rules, jump to Stage 2 or 4. If the AI's writing sounds like a machine, Stage 3 is the place to start. If your setup feels heavy, Stage 4 alone is enough. Every post stands on its own, so you do not need to read them in sequence.

## Stage 1: Start here, why AI work drifts out of control

No setup needed yet. This stage gives you the big picture: why AI work stalls, what you can hand over, and what to keep a hand on.

- [The 5 Levels of Claude Code: You Don't Choose to Upgrade, the Ceiling Forces You](/blog/posts/en/claude-code-five-levels): A five-stage map of where people get stuck with AI, and how to get past each one.
- [Claude Code Initial Prompts: Six Practical Habits for Working with AI](/blog/posts/en/claude-code-initial-prompt-tips): How to open a session: six habits that make the AI understand the goal and stay on track.
- [Claude Code Workshop Prep Notes: Teaching Non-Coders to Go Terminal-First](/blog/posts/en/claude-code-workshop-notes): Why you still do 90% of the work yourself even when you chat with AI all day, and how to move past question-and-answer.
- [A Year In, My Answer to "Terminal or Desktop App?" Has Changed Three Times](/blog/posts/en/cli-vs-desktop-three-answers): Desktop app or terminal? My answer changed three times in a year, with a three-step routine for beginners.
- [Judging AI Risk on Two Axes: Reversibility × Environment Isolation](/blog/posts/en/ai-risk-judgment-framework): Two questions before you let go: can you undo it in five minutes, and does it touch other people? Draw your red lines on a 2x2 grid.
- [AI Security Boundaries: The Lobster Craze, Presidio, and My Three Rules](/blog/posts/en/ai-security-boundary): Worried about leaking secrets or AI touching files it should not? Two layers of defense: swap secrets for placeholders, and block actions with hard gates.
- [Turning Books into Claude Skills: From Textbooks to Atomic Habits, the World Is Already On It](/blog/posts/en/book-to-skill): Your first look at Skills: turn a book into a reusable skill pack, plus three common traps.

## Stage 2: Build your own working setup

This stage is about layering rules, skills, and automatic checks so every session starts from your habits. Manage the conversation space first, add rules next, and only then think about verification and delegation.

- [1M context isn't about holding more — it's about managing better](/blog/posts/en/context-session-management): A bigger context window is not automatically better: five ways to manage a session and the two most common traps.
- [The Real Next Level in Claude Code: Context Management and Hooks](/blog/posts/en/context-management-hooks): What to do when rules pile up: understand context management, then meet Hooks, the gatekeeper.
- [How Claude Code Skills Actually Load: Lazy Loading and a 30-50% Trigger Rate](/blog/posts/en/claude-code-skills-mechanism): Skills load on demand, and passive triggering only works 30-50% of the time, so call them yourself.
- [The Claude Code Ecosystem: Skills, Hooks, and Agents in Practice](/blog/posts/en/claude-code-ecosystem-skills-hooks-agents): One map of what Skills, Hooks, and multi-agent setups each do, and how to combine them into steady daily automation.
- [Practical Claude Code Setup: Slimming CLAUDE.md, Quota Control, and Automated Workflows](/blog/posts/en/claude-code-tips-apr-w17): When your config file runs to a thousand lines and the model starts forgetting, how to split rules, memory, and hooks into separate jobs.
- [I scanned 500 Claude Code sessions and the AI stopped making the same mistakes](/blog/posts/en/self-improving-claude-md): Scan 500 sessions and distill rules from the moments you scolded the AI, so it stops repeating the same mistake.
- [Having Claude Dig Through a Month of My AI Chats: Habits, Mods, and Auto Mode Rules](/blog/posts/en/mine-a-month-of-ai-chats): Skip other people's prompts: have the AI read a month of your chats and extract the instructions that fit you.
- [Switching Your AI's Working Mode with One Command: Building work-mode and a Week of Testing](/blog/posts/en/work-mode-ai-working-modes): Turn your most repeated reminders into three working-mode switches, with test results and prompts you can copy.
- [The Skills and Hooks I Use Every Day, Now Open Source](/blog/posts/en/harness-starter-kit-release): The Skills and Hooks I use every day, open-sourced for people without a coding background.
- [cc-audit: A Skill That Stops Claude Code from Burning Your Tokens](/blog/posts/en/cc-audit-skill): Quota vanishing for no clear reason? Four hidden drains and a five-minute checkup tool.
- [The Blind Spot in AI Self-Verification — Why You Need an Uninformed Agent to Audit](/blog/posts/en/ai-self-audit-blindspot): The AI says it is done but skipped things: audit with a fresh, uninformed session to catch the blind spots.
- [How to Write a Gate That Actually Blocks](/blog/posts/en/gates-that-actually-block): Why do automatic checks still let mistakes through? Five design principles for gates that actually block.
- [No Error Doesn't Mean Success: Silent Failures, Opus Fabricating Tool Output, and the Hook That Finally Stops It](/blog/posts/en/silent-failures-and-confabulated-tool-results): A schedule silently stalls, the AI claims a mail was sent: three safeguards so failures stop depending on luck.
- [Cross-Model Review: Stop Letting AI Grade Its Own Work](/blog/posts/en/cross-model-review-council): Let a different model do the review so the AI stops grading its own work.
- [More Subagents Won't Make You Faster](/blog/posts/en/more-agents-wont-make-you-faster): More agents do not automatically mean more speed: how to decide what is worth splitting off.
- [Opus Commands, Sonnet Implements, Fable Advises: How I Split the Work Across Three Models](/blog/posts/en/opus-sonnet-fable-division-of-labor): Run three models as a team: who plans, who builds, and who advises.
- [I'm Stuck at Stage 2.5 of AI Adoption](/blog/posts/en/ai-adoption-stage-2-5-automation): From watching over its shoulder to checking results after waking up: how overnight runs and a morning list cut daily collaboration time.

## Stage 3: Make AI speak plainly

Even with your rules and checks in place, AI can still slow you down with how it talks. It drifts off topic, slips into jargon, writes stiff drafts, or hedges every answer with disclaimers. These four posts cover everyday chat habits, plain-language standards, better writing briefs, and using overly defensive models as behind-the-scenes reviewers.

- [7 Practical Tips for Talking to Claude 5: Less Drift, Less Chatter, Less Slacking, Less Nagging](/blog/posts/en/claude-5-conversation-tips): Seven habits to keep chats focused, including answering every point in one pass with voice input, open-source skills, and a hook that checks for proof.
- [Two Skills for Making AI Speak Plain Language: ASD-STE100 for Grammar, ISO 24495 for Structure](/blog/posts/en/plain-language-skills-asd-and-iso): Split plain language into grammar (ASD-STE100) and structure (ISO 24495), start with a one-line rule, and install the two open-source skills only if the model drifts in longer chats.
- [Why AI Writing Always Sounds Like a Machine: The Fix That Got It Right on the First Pass](/blog/posts/en/ai-writing-sounds-like-a-machine): Why heavy constraints make drafts sound defensive, four briefing changes that got three voiceover scripts approved on the first pass, and how to build personal writing rules from your chat history.
- [The Inaugural Codex Defensive Writing Contest](/blog/posts/en/codex-defensive-writing-contest): Why overly defensive models frustrate you in direct chat, and how to move them behind the scenes so another AI calls them for adversarial reviews and edge-case testing.

## Stage 4: Clean up and slim down

After a few months, or after a new model arrives, rules pile up, memory bloats, and alerts multiply. This stage is about cutting back, and measuring that the cut did not hurt.

- [Cutting Rules to Save Tokens: One Week of AI Harness Ablation](/blog/posts/en/harness-ablation-one-week): Back up, then remove: three trimming experiments and four screening questions, with a matching video.
- [My CLAUDE.md Boiled Down to Eight Lines of "Take Pride In…, Take Shame In…"](/blog/posts/en/claude-md-eight-honors): A config file cut down to eight pairs of lines, plus a mock official memo and a sixteen-character motto.
- [My AI's Memory Files Kept Growing, So I Deleted 101 and Added a Gate](/blog/posts/en/trim-ai-memory-files): The AI's own memory files grew past four hundred: how to sort them, cut them, and add a gate on writing.
- [159 Confirmation Prompts in 14 Days, and About 70% Were False Alarms](/blog/posts/en/hook-false-positive-rate): When confirmation prompts fire too often people click through without reading: a 14-day audit and how to cut false alarms.
- [Auditing Workflows After a Model Upgrade: How to Rethink and Trim Your AI Skills](/blog/posts/en/opus-55-rethink-old-skills): After a new model ships, drop old rules by testing without them and keep only what is still needed, in layers.
- [Six New Context Engineering Rules for Claude 5, and the 1,473 Lines I Cut](/blog/posts/en/claude-5-context-engineering-six-rules): Following the official context engineering guide, 1,473 lines cut from a setup built up over four model generations.
- [A Rule Being Written Doesn't Mean It Got Read](/blog/posts/en/rule-written-is-not-rule-read): A rule being written does not mean it was read this turn: say "open and read first" at the call site.
- [Fable 5's One-Week Return: Turning the Most Expensive Model into a Skill Distillation Engine](/blog/posts/en/fable-5-return-skill-distillation): Let the strongest model write your judgment into a standard procedure, then hand it to a cheaper model to run.
- [Fewer Prompts Is Not Less Control](/blog/posts/en/harness-portability-claude-gpt-converge): Slimming is not the same as letting go: a well-layered setup works with any tool, with a video.

## Videos

These videos pair with the stages above. They are in Chinese.

- [Why more rules make Claude listen less (Chinese-language video)](https://youtu.be/OFAPR52Zwd4)
- [Just started with Claude Code or Codex? My starter pack of habits, free (Chinese-language video)](https://youtu.be/ld2iiMqGUxM)
- [You do not have to pick Claude or GPT (Chinese-language video)](https://youtu.be/CwxlCXy0j1Q)
- [Which AI is best? Claude as the brain, directing Gemini and Codex (Chinese-language video)](https://youtu.be/LlxyWJU2uDQ)

That is the whole route.
