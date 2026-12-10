---
author: Dustin Yuchen Teng
pubDatetime: 2026-07-31T04:00:00Z
title: "Two Ways to Talk to AI: Long-Form Voice Reviews and Cloud vs. Local Transcription"
slug: en/voice-input-two-modes
featured: false
draft: false
tags:
  - ai-workflow
  - productivity
  - gemini
description: 'Use push-to-talk for quick chores, and switch to one long recording when reviewing slides or system architecture before handing the transcript to AI. Includes benchmark numbers comparing the Gemini web app and local Cohere Transcribe 2.0.'
tldr: 'Keep losing your train of thought when talking to AI? Use push-to-talk for small tasks, and record one uninterrupted rant when walking through a whole deck or complex idea. If you don''t want to mess with setup, drag the audio straight into the Gemini web app: a 23-minute recording came back in 55 seconds with zero typos.'
signature: "9"
---

Back in March, I was still wishing my coding and prompting tools had built-in voice input. Then Claude Code and Codex both added microphone support, and I realized pretty quickly that having a mic button was never the real issue. The harder part was figuring out how to get my own rhythm of thinking out loud.

At first I assumed I only needed short commands, so I installed a push-to-talk tool like SayIt: hold a key to record, let go to transcribe. Later, whenever I had to walk through a whole line of thought or review an entire project, I found myself wanting to just hit record and keep talking. Eventually I split voice prompting into two habits: push-to-talk for quick chores, and full recordings when I need to think straight through without interruption. I'm still figuring out the right balance between the two.

## Push-to-Talk for Chores, Long Recordings for Deep Thinking

Push-to-talk works great for short, isolated instructions. With something like SayIt, you hold down a key, talk, let go, and get your text. For everyday chores, it's super handy.

The moment a task gets bigger, though, talking in tiny chunks starts to drag. Going through a whole course deck to check the flow, mapping out system architecture, reviewing a long document, or doing a full QA pass all break down when you have to keep stopping and starting. Those jobs fit a full recording much better: open QuickTime, keep your eyes on the screen, and say everything from start to finish in one go. When you don't have to pause every ten seconds to tidy up your sentences, it's surprisingly easy to drop straight into deep flow.

Once you're done talking, transcribe the whole file and hand it over to AI to run with.

## Turning "Look and Talk" Into a Review Habit

In day-to-day reviews, this long-recording workflow is dead simple: hit record, drop the audio into the Gemini web app to transcribe it, copy the whole wall of text, and paste it into Claude Code to make the edits.

The first time I actually read one of my own review transcripts, I had a bit of a shock. I didn't realize how cranky I sound when I'm staring at my screen:

> "Okay, seriously, who made this slide? This makes zero sense. Why is this split across so many slides? What is going on here?"
>
> "Honestly, what you have right now is terrible. Go tell another tool to make a bolder version."

At first my girlfriend was genuinely alarmed watching me sit in front of my computer ranting at myself like that, though I think she's gotten used to it by now (maybe?). All I can say is: "Please don't get mad and hang up on me, Claude. Thanks."

## Transcribing Long Audio: Cloud Web App vs. Local Models

The real bottleneck with long recordings is transcription. To chew through a 15- or 20-minute audio file quickly, you have two main options: a cloud multimodal model or a local model. Which one you pick comes down to whether you want the lowest friction and highest accuracy, or you want the audio to stay on your own machine without heavy hardware requirements.

If you're fine uploading the audio to the cloud, the easiest zero-setup move is dragging the file straight into the Gemini web app. Backed by Google's compute, a 23-minute recording finished in 55 seconds with zero typos. One click to copy, paste it to an agent, and let it get to work. For speed and accuracy, nothing else comes close.

If you don't want to keep switching to a browser, you can also run a CLI in headless mode and let Claude Code or Codex call a multimodal model directly. The key rule here is making the model use its native audio understanding to read and transcribe the file itself, instead of shelling out to Whisper or slicing the audio up with ffmpeg first. Native multimodal transcription has roughly the same error rate as standard speech-to-text tools, runs much faster, and includes speaker diarization out of the box. If you already pay for a Google Drive plan that includes AI quota, it's a great way to offload grunt work like transcription, image recognition, and long-document summaries to background agents. I once spun up 10 Gemini agents at the same time to read a 193-page report and didn't feel a pinch at all.

If you'd rather keep your audio local for privacy or offline use, Cohere Transcribe 2.0 is slightly behind Gemini's transcription (which is fast, accurate, and identifies speakers), but miles ahead of older local models like Qwen 3 ASR and Whisper. I tested it on two mixed Mandarin-English recordings, one 6 minutes long and one 14 minutes long, and got these numbers:

- Cohere Transcribe 2.0: 11 seconds / 22 seconds to transcribe, 2GB memory usage, 5% error rate.
- Lighter variant: 4 seconds / 8 seconds to transcribe, 0.8GB memory usage, 8% error rate.

I've already swapped it in to replace my old local model.

## Practical Limits and Trade-offs

Before wiring long-recording transcription into your daily workflow, it helps to know a few practical gotchas up front:

First, post-processing overhead with local models. Cohere Transcribe 2.0 doesn't have built-in speaker diarization, so you'll need to pair it with something like pyannote if you need to separate voices. Its output also comes with no punctuation and uses Simplified Chinese, though you can clean both up quickly with OpenCC and a cheap LLM.

Second, language-specific trade-offs. Beyond those two main setups, I've tested other speech-to-text models too. One of them was the strongest I've seen at Taiwanese Hokkien, but slightly worse than Qwen at Mandarin. In the end, pick based on the languages you actually speak.

Third, filler words. Everyone throws in "ums" and "uhs" when they talk. If the transcript is turning into a published article or formal notes, clean them up afterward. If you're just pasting it as a prompt for AI to revise slides or code, leave them in. On a subscription plan, those extra tokens barely register, and there's no point breaking your train of thought just to sound tidy.

## Appendix

If you want to put the AI quota from your Google Drive plan to work and let Claude Code or Codex call a multimodal model right from the terminal, you can hand them the command below to wire up as a SKILL. Just make sure you've logged into your account in the antigravity CLI first.

```bash
agy -p "Use your own native multimodal audio understanding to transcribe the following audio file verbatim. Do not call whisper, run ffmpeg analysis, or use any external speech-to-text tool; read and listen to the audio file directly. Audio path: <absolute-path>. Transcribe word for word without summarizing or omitting anything, and label each segment with the speaker and a [MM:SS] timestamp." --model "gemini-3.6-flash-high" --add-dir <audio-directory> --dangerously-skip-permissions
```

The whole point of this command is in the prompt: it forces the model to rely on its native audio understanding instead of shelling out to whisper or ffmpeg preprocessing, and asks for a complete transcript with speaker labels and `[MM:SS]` timestamps using `gemini-3.6-flash-high`.

<!--
2026-10-09 W42 addendum: Verbatim from the 10-05 17:05 Threads post (added half-width spacing, normalized filler characters). Added non-source text: subheading (framing line).
-->

<!--
List of added non-source sentences (fidelity disclosure):
1. "The bottleneck with full recordings is transcription. Here is what I use right now." - Type: transition (bridges the full-recording habit from Source A to the transcription setup in Source B)
2. "Someone asked how accurate this transcription method is." - Type: transition (Source D was originally a reply to a question; restored the context)
3. "Others also recommended alternative STT models." - Type: transition (Source E was originally a reply to a recommendation; restored the context)
4. "The day before, I spun up 10 gemini agents at once..." - Type: rephrasing (original said "yesterday"; changed to "the day before" since the post is detached from the original posting date)
5. "Back in March I was still wishing:" / "Later the tools added support one by one, and the question became how to use them." - Type: merged aside (wishing for voice input, merged from the 2026-08-14 weekly digest)
All remaining sentences are verbatim from sources or only lightly cleaned for punctuation and line breaks (including rejoining a CLI command wrapped for mobile layout into a single line and removing emoji).

2026-10-26 splicing and flow pass:
- "I tried one of them before; its strongest suit is Taiwanese Hokkien, though its Mandarin accuracy is slightly behind qwen." - Type: rephrasing (supplied missing pronoun antecedent)
- "If running a CLI feels like too much hassle, there is actually a simpler zero-setup option." - Type: transition
Turned the addendum heading into a natural section, added transition lines, and clarified pronoun references for the STT models.
-->

<!--
2026-11-12 full rewrite during back-catalog review: consolidated scattered post fragments into one main thread distinguishing push-to-talk from long-form recording, and moved the CLI command into an appendix so the core transcription criteria apply generally to current multimodal models.
-->

<!--
2026-12-11 merge and full rewrite: folded in local Cohere Transcribe 2.0 benchmark numbers and the "long recording -> Gemini web app transcription -> paste into Claude Code for review" workflow, reorganized into a single arc covering the two voice modes, review habit, cloud vs. local model selection, practical limits, and appendix, with internal CLI details consolidated in the appendix.
-->
