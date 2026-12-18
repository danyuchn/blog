---
author: Dustin Yuchen Teng
pubDatetime: 2026-12-18T00:10:00Z
title: I Tweaked My AI’s Email Rules at Least a Hundred Times. Then I Cut Them Down to One Sentence.
slug: en/declarative-harness-end-state
featured: false
draft: false
tags:
  - ai-workflow
  - harness
  - productivity
description: 'If you add a rule every time your AI screws up, you might be teaching it to be dumber and more expensive. It took deleting hundreds of thousands of characters of instructions for me to finally figure out how to quit micromanaging.'
---

I had this really stupid problem. I couldn't get AI to sound like me when it replied to emails.

It was way too polite with some people, way too flippant with others, and every now and then it sounded a little condescending.

I have a set of instructions for my AI (what everyone's been calling a skill lately) that I use to draft replies to people. I've tweaked that one set of instructions at least a hundred times.

Every time I chewed it out, I'd have it add a rule while we were at it so it wouldn't make the same mistake again.

Then the other day it occurred to me, why don't I just scrap the whole thing and leave one sentence?

> Before you reply, look through our recent exchanges, get a feel for the relationship, and mimic the tone I've used with this person in the past.

To my surprise, that took care of it.

What the hell had I been doing all this time?

## I've written to this person before, for crying out loud

Say you were going to reply to an email for me and you wanted to know just how polite I usually am with this person. What's the quickest way to find out?

Go look at how I've talked to them before. There you go.

All I really wanted was for the whole thread to read like it was written in the same voice, with nothing sticking out. There were already plenty of examples written by yours truly. Just have the AI pick up where I left off and sound like me.

Then I realized I'd been doing the exact same dumb thing with my students.

## Every section's there. Now what?

I teach the GMAT. Sometimes after I've sat down with a student and figured out what they're struggling with, I'll hand the AI a transcript of our conversation and ask it to put together a full study plan for the student to take home and follow.

That set of instructions was a Frankenstein's monster of rules, too.

Because I distinctly remember talking to the student about this one thing, so how come that whole section's missing from the study plan again?

Chew it out. Add a rule.

Next time it leaves out a different section. Chew it out again. Add another rule.

It's really easy for a control freak like me to get sucked into this. I've got the entire transcript right there, after all. I can hold it up against the study plan, point to any bit it missed, and I've got a damn good case for sending it back.

But say the AI's been very good today and written down every last thing the student and I talked about. Would I be willing to guarantee that the student could pick up that study plan and know how to go about studying from here on out?

Yeah, I don't think I would.

So what the hell was I checking for?

Eventually I stripped out all those constraints and did just one thing. I had another AI pretend to be the student and read through the study plan to see where it got confused or couldn't tell what I meant.

And once again, problem solved.

What I was actually worried about was the student getting the plan and having no idea what to do with it. I couldn't have cared less about a missing section in and of itself.

There's a world of difference between the two. With the first problem, every time you catch the AI leaving out a section, there's another rule you can add. With the second, even I have no idea ahead of time which bits the student will have trouble understanding. How the hell am I supposed to finish writing those rules?

## Congratulations, you've built yourself a house that violates every building code

I used to routinely write instructions for my AI that ran to 30 or 50 steps.

As a fellow control freak, I completely understand the urge to have your AI jot down what it learned every time you correct it. What, am I supposed to go through this whole spiel again next time?

The trouble is, the model isn't going to stop and think about why you asked it to do this thing in the first place, figure it out, and take down all the rules you no longer need while it's at it.

It'll very obediently keep slapping on whatever patches you ask for.

An AC unit hanging off the wall, bars on the windows, a balcony extended out over the street, a corrugated metal roof... Eventually you've got yourself one ugly, illegally built house.

And it's expensive as hell to live in.

A lot of the time, the reason you keep upgrading to more expensive AI subscriptions and still blowing through your usage limits is that your AI lives in a hoarder's house where rules keep coming in and nothing ever gets thrown out.

I recently cut hundreds of thousands of characters' worth of rules and instructions I'd written for Claude Code. Most of them used to spell out what I wanted it to do along the way. Now I spell out what the finished product should look like and try to put into words how I'd decide whether to accept it.

If it doesn't pass, it can go back and fix it on its own.

After deleting all that, I couldn't tell much of a difference in performance. I did have a lot more of my usage allowance left over, though.

A month into this, what I've noticed is that my AI gets stopped halfway through a job by some rule or other a lot less often, and it makes far fewer mistakes using tools. I'm also spending 60% less on the other AI agents I send off to help.

The best damn part is how much of the work I can take on the first try. It's cut way down on the time I spend checking in on the AI halfway through a job and going back and forth with it.

## Why did you send it back last time?

If you want to start tearing things down too, I'd suggest opening up whichever set of instructions you've managed to pile the most rules onto. Pull up the last few conversations where you couldn't help interrupting the AI halfway through a job or took one look at the finished product and sent it back.

Pick a rule where you've gone into painstaking detail about how to do something, and ask yourself one question.

If it didn't follow a single one of my steps, what could it hand me that I'd still be perfectly happy to take?

Going back to my emails, if I were to write down how I decide whether a draft's good enough, it'd look something like this.

> **What I want**
>
> Draft a reply that sounds like me talking to this particular person.
>
> **How to tell if it's any good**
>
> Pull up our recent exchanges and read the draft as the next email in the thread. Get a feel for our relationship, look at the tone I used in my last few emails, and see if anything about this one feels out of place.
>
> **What's off-limits**
>
> Just draft the reply. Don't send it.

You can also toss the following prompt straight into your AI and have it help you figure out what you can tear down.

```text
Read through the rules and instructions I currently have for you, along with the recent conversations where I've had to interrupt you or send your work back a lot. Help me find where I'm micromanaging how you do things, step by step.

Leave any rules about things that can't be undone exactly as they are. Same goes for rules I wrote to deal with quirks of the tools themselves. If the system can check something automatically, set up an automatic check.

For everything else we can fix if it goes wrong, go ahead and automate anything that follows a set procedure and can be automated.

For things that call for judgment, use yours to rewrite the instructions. Spell out what I want to see when you're done, how to tell if it passes, and what lines you can't cross. Include examples. If you don't know what I'd consider good enough, ask me.

Finally, add this sentence to the instructions you normally read:

If we're not on the same page about the goal of a task yet, ask me what I want things to look like when you're done, then get the acceptance criteria and tests in place before you start.
```

## What if AI gets dumber again one day?

I think that's a pretty legitimate worry.

If you get the smartest model available today to rewrite your instructions, it might decide a lot of the steps you've spelled out are redundant. You whittle the whole thing down to one sentence and sure enough, it can still do the job.

Then one day you switch to a slightly dumber model and the whole thing falls apart.

So now I'll pull up an old conversation and have the weakest model I have access to redo the job. Or I'll get another AI to read through my past conversations, pretend to be me, and boss the weakest model around.

What I'm hoping is that if the models do get dumber one day, the worst that happens is the work doesn't pass muster and the AI has to go back and give it a few more tries. What it has to hand me before I'll take it needs to be crystal clear.

And it's pretty easy to screw up the part where you decide what's good enough, too.

I stripped two sets of writing instructions down to one sentence each and ran a blind test with 6 writing prompts. For each one, I put the pieces from the different versions side by side, hid which version wrote what, and just picked the one I liked.

The most stripped-down version won 4 out of 6.

There was another version where I'd shown considerable restraint and added just 4 hard rules about writing style. According to the computer, the wording that version produced was a closer match to the original.

Put it in front of a human being? 0 votes.

So these days, when I'm tweaking the writing style, I still cover up the names and read the damn things myself.

You can try this with the last piece of work you sent back. Take out one rule, spell out what it'd take for you to accept the work, and have the weakest model you've got redo it.

If you'd take it this time, you can leave that rule out.

<!--
作者原話與改寫來源
「回信之前翻翻最近的對話，揣摩雙方關係以及模仿我之前會用的語氣」出自 01-threads-posts.md 回信貼文，亦收錄於 dustin-own.md 親身例子一。
「我怕的不是真的漏掉段落，怕的是學生拿到之後不知道怎麼做。」出自 01-threads-posts.md 讀書計畫留言，亦收錄於 dustin-own.md 親身例子二。
「遇到目標還沒對齊的任務，先問清楚我最終狀態希望看到什麼，設定好驗收標準跟測試再開工。」出自 01-threads-posts.md 規則盤點貼文，亦收錄於 dustin-own.md 讀者提示詞。
回信的結果、驗收及紅線為依 dustin-own.md 回信草擬案例與不可逆事項限制所寫的示範，非逐字引言。可複製提示詞依 01-threads-posts.md 規則盤點貼文及 dustin-own.md 讀者提示詞改寫。

數字來源
標題一百多次、正文不下一百次、回信規則只剩一句，出自 01-threads-posts.md 回信貼文及 dustin-own.md 親身例子一。
讀書計畫只做一件事、再派一個 AI 扮演學生，出自 01-threads-posts.md 讀書計畫留言及 dustin-own.md 親身例子二。
30 到 50 個步驟，出自 01-threads-posts.md 結果與測試驅動留言及 dustin-own.md 他的做法。
幾十萬字，出自 01-threads-posts.md 刪減 Claude Code 規則貼文及 dustin-own.md 親身例子三。
一個月、花費減少 60%、很多工作一次過，出自 01-threads-posts.md 個人使用成效貼文及 dustin-own.md 親身例子三，為作者個人觀察。
挑一條規則、最弱模型跑一次，出自 dustin-own.md 讀者要做的事。提示詞最後補一句，出自 01-threads-posts.md 規則盤點貼文。另一個 AI 扮演作者指揮最弱模型，出自 01-threads-posts.md 測試方法留言。
兩份寫作工作說明、各剩一句，出自 dustin-own.md 盲測摘要。6 題、贏 4 題、加 4 條紅線、人眼 0 票，出自 02-worklog.md 匿名盲測紀錄及 dustin-own.md 盲測摘要。
-->
