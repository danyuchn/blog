---
author: Dustin Yuchen Teng
pubDatetime: 2027-01-01T01:29:00Z
title: Stop Asking AI to Review Your Checklists. Admin Workflows Break on Order.
slug: en/admin-process-state-machine-check
featured: false
draft: false
tags:
  - ai-workflow
  - productivity
description: 'Before migrating existing students to a new system for my one-person teaching business, I had AI check my admin workflow as a state machine. It found bugs in 11 out of 12 checks, no coding required.'
---

A lot of people plan an admin workflow by pasting their steps into AI and asking if anything is missing. It sounds smart, but it's actually pretty dangerous.

A checklist only tells you whether you left out a step. It won't show you what blows up when events happen out of order.

Lately, I've been planning a major overhaul of my course service specs: moving existing students into a new system while turning on new features for new ones. When I first wrote down the tasks, my mind was completely on the new features and price changes. I didn't plan how existing students would migrate into the new system or how their permissions would be enabled at all. On top of that, a big part of this migration relies on manual outreach and manual setup, so it's way too easy to mix things up.

## Why a Checklist Review Won't Save You

Checklist thinking rests on one fatal assumption: the world will politely follow your script. You finish one step, and only then does the next one happen.

Real-world admin work never behaves like that. Students pause their classes mid-way, documents get updated out of nowhere, and a manual notification goes out a beat later than system access. Every action looks fine on its own. Swap the order, and the whole workflow breaks.

Staring at that pile of messy manual steps, a thought suddenly hit me: "Somehow it just hit me, isn't this a state machine?!"

Don't let the jargon scare you. In plain English, a state machine just describes what state something is in right now, and what state it moves into when a specific event happens. You don't need to know how to code at all. As long as you describe your admin workflow in terms of states and events, you can ask AI to hunt for bugs the same way it checks program logic.

Think of a vending machine. At any moment it sits in exactly one state: waiting for coins, coins inserted, dispensing, or giving change. It only moves to the next one when an event happens, such as a coin going in, an item being picked, a delivery finishing, or a refund request.

[![Vending machine state diagram: inserting a coin moves it from waiting for coins to coins inserted, picking an item starts dispensing, delivery leads to giving change, and returned change brings it back to waiting; a refund goes from coins inserted straight to giving change](/blog/assets/posts/admin-process-state-machine-check/1-vending-machine-en.jpg)](/blog/assets/posts/admin-process-state-machine-check/1-vending-machine-en.jpg)

Admin workflows work the same way. No item comes out before a coin goes in, just as a student shouldn't get access to the new system before agreeing to it.

## Three Rounds of Grilling and a Full Path Check: 11 Bugs in 12 Checks

Before taking the workflow live, I had AI grill me on the entire migration process for three straight rounds. I call this an interrogation. It forces every fuzzy edge case out into the open.

After the interrogation, I ran an even tougher check. I had AI use a tool originally built to verify software logic to walk through every possible sequence of events. Whenever a path broke one of my rules, the computer flagged that exact failing path. That's called a counterexample.

The result: out of 12 checks on my original workflow, 11 turned up counterexamples.

None of these bugs were things you could catch just by looking at a checklist:

- A student got access to the new system before they had agreed to it.
- Entitlements a student had already paid for got altered during the migration.
- A student's expiration date got wiped when they paused their classes.
- A student had already paused, yet nobody stopped the reminder emails.
- A document was updated, yet the system still showed the old version.

Every one of these is a blind spot where separate events collide and the order goes wrong. Working from those counterexamples, I added nine rules to the workflow, ran the check again, and finally got everything to pass.

## Next Time, Don't Just Ask AI to Check Your List

Pick one admin workflow at work that you're most afraid of messing up. Stop asking AI to just scan your checklist for missing items.

Rewrite the workflow as what state something is in now and what state it turns into when an event happens. Tell AI to treat it as a state machine, run through every possible order of events, and force it to find counterexamples that break your rules.

Letting a bug blow up on your computer is free. Letting it blow up in front of a client is expensive.

## Appendix

The "tool originally built to verify software logic" mentioned above is called TLA+. Tell AI, "Use TLA+ to check this workflow for me," and it will know exactly what kind of check you mean.

<!--
Sources
Quoted text:
- "Somehow it just hit me, isn't this a state machine?!": from `dustin-own.md` and `source-threads.md` (Dustin's public Threads post, 2026-12-27).
Numbers:
- One-person business: from `source-facts.md` (the author is a teacher running a one-person business).
- Three rounds (three straight rounds of questioning): from `source-facts.md` (had AI question the workflow for three straight rounds first).
- 12 checks, 11: from `source-facts.md` (11 out of 12 checks on the original workflow turned up counterexamples).
- Nine (added nine rules): from `source-facts.md` (all passed after adding nine rules).
-->
