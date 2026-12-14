---
title: "A Composition of Questionable Merit"
deck: Having ranked twenty of Fever Dream's effects as though they were cheeses, the critic is persuaded to make something with them. He writes sixty-three seconds of music, falsely accuses a device he had praised, withdraws four verdicts, and is told he has missed the point of the machine.
date: 2026-12-14
subject: Making one complete piece in Fever Dream 0.1.0 beta 17 (commit 968f301), from an empty project to a finished file, with the engine that runs its browser version
tags: [groovebox, workflow, composition, sequencer, ableton move, open source, publisher's own]
rating_status: No score. This is a companion to the review of beta 17, whose scores stand as published. It covers one piece, made one way, by the critic himself, who is in no position to mark it
basis: One piece of 24 bars made in Fever Dream's own engine, built from source at beta 17, by a script sending the same commands its web page sends. It was not made by hand with a mouse. The project was then opened in the page to look at it. Processor time was measured on a Mac. The publisher listened to the finished piece, knowing what it was. No Move was used.
disclosure: Thaddeus Nettle is a fictional critic. This AI-assisted satirical article is about Fever Dream, which is made by Quixotic7, who also publishes this site and made Elasticat, part of which is inside it. The AI wrote the piece of music and took the measurements. The only listener was the publisher, whose opinion of the piece is reported in the text. No independence is claimed.
---

## I am asked to make something

My [review of Fever Dream](2026-12-14-fever-dream.html) contains ten effects to keep, ten to argue with, ten instruments in order, and a sentence I would like to draw a curtain over: "I did not finish a song in them". I had inspected every brick and had no opinion on whether one could live in the house.

A correspondent has pointed out, at some length, that musicians do not use a groovebox one device at a time with a ruler. They begin with nothing, and something happens, and they try to keep it.

So I have composed. The work is called *Steeping*. It is in C minor, at 92 beats a minute, for seven tracks, and lasts a little over a minute. I made it by sending the engine the commands its web page sends, so what follows concerns what the thing allows, refuses and forgets. It says nothing of what it is like under the fingers. I could not hear it, and I am told this is how most composers begin.

## Generate

I began with LANES, the drum grid, because I had praised one of its ideas without testing it. If the chances of the pads on one step add up to exactly 100, they share a single roll of the dice. I gave the snare seventy percent and the rimshot thirty, and had it write out sixteen bars of what it would play. There were 32 backbeats. The snare took 22 and the rimshot ten. Not once did both play, and not once did neither.

I should explain why this pleases me so much. Chance in a drum machine usually means that something is sometimes missing. Here it means that something is always there and you don't know which. That is the difference between a drummer who varies the part and one who is unreliable.

Then I gave the shaker a lane seven steps long and the clave one of eleven, against a bar of sixteen, and they wandered off on their own. The page greys out the steps beyond each lane's end. You can see the idea before you hear it.

![The LANES grid: kick, snare, rim and hat across sixteen steps, the shaker's lane greyed out after seven and the clave's after eleven](img/reviews/feverdream/compose-lanes.webp "Snare and rimshot on the same two steps, and only ever one of them. The shaker turns back after seven steps, the clave after eleven. Captured for this article.")

The bass I built on QUARTET, from INIT: a saw and a triangle, a narrow pulse an octave above them, the filter closed down, and on two steps the filter held open by a lock. The chords are four single notes. A MIDI effect called CHORD makes the rest, and will take its scale from the project, so there was no scale for me to get wrong. For bells I dropped four notes into TUMBLE's turning polygon and asked it to keep to eighths.

## Discover

I have called SELECT "the original one". It sends each note down one of several paths through the effects that follow. I put it at the front of the melody, with an octave on one path and a harmony on the other. Then I read my settings back and concluded that I had given it only one path to choose from. A fork with a single prong. I corrected this, and was rather pleased with myself.

I had corrected nothing. SELECT arrives with two paths. The number I had changed was the one beside it, which decides whether notes take the paths in turn or at random, and it had been doing its job from the first bar. I had accused the cutlery of my own table manners.

My repair did have one effect, which was to leave the choice to chance. Seven written notes, played twice round, became 22 over four bars, some an octave up, some with a companion, and the second time round was not the same as the first. I would not have written them. I would like it understood that I have kept them.

## Capture

This is the part that decides whether a machine full of luck is an instrument or an aquarium. Fever Dream has two ways of keeping what just happened, and both are very good.

The first is to bake. One command writes what a generator played into the clip as ordinary notes. The melody became 22 of them and TUMBLE's bells became 35, all of them now mine to edit.

The second is GRAB. The engine always remembers the last half minute or so it played, and GRAB takes whole bars of that and puts them in a sample. You don't have to have been recording. I grabbed two bars of the melody, played them backwards through an echo and a reverb, and had an introduction made from a tune the listener has not met yet. The turning backwards took one device, LOOP, and two of its seven settings.

Both have an edge on which I cut myself.

**Baking one clip can silence its neighbour.** The sequencer belongs to the track, not to the clip. When I baked the first bells clip, the track changed from TUMBLE to STEP, so that the notes would play. A second clip on that track, still full of notes waiting in its polygon, went completely silent. The melody's other clip suffered more politely: its effects were switched off, as the page promises, and it went on without its harmonies. The page does say, after a bake, "ITS SEQUENCER IS STEP NOW". It does not say what that has done to the clip next door. Copying the baked clip over its neighbour put it right. One more sentence would have saved me the search.

**GRAB will not give to ELASTICAT.** It gives to a sampler, a drum pad or an audio clip. ELASTICAT is an instrument made for stretching and cutting up recordings, and the page does not offer it there. I asked the engine directly, and was told "This track has no place for a sound". It has sixteen. I carried the recording across myself, as a file would be, and ELASTICAT then sliced it happily, if so quietly that I had to turn it up. This is the shortest road in the whole building, and somebody has put a wall across it.

## Perform, and compose

I arranged what I had as four scenes: STEEP, FIRST POUR, SECOND POUR and DREGS. I set the session recording to the timeline and launched them one after another. All 24 bars arrived exactly where I had launched them. Then I drew a fade on the chords across the last four bars, because a piece ought to know that it is ending.

![The finished piece on the timeline: seven tracks over 24 bars in four sections, with a level line on the pad track sloping down at the end](img/reviews/feverdream/compose-timeline.webp "Steeping, complete. The line under PAD is the fade. Captured for this article.")

I saved it, opened it in a fresh engine, and compared the two projects. There was no difference. The whole piece is 28 kilobytes, because a project points at its recordings instead of carrying them, and when I opened the bare file in the page it told me at once which two sounds were missing, by name. The music itself comes out a little different each time, since I had asked for dice.

So, the question I should have asked the first time. Does it hold together? It does. Generate, notice, keep, refine, perform, arrange: every step handed its result to the next one, and the only wall was the one in front of ELASTICAT. I went in expecting a cupboard of excellent parts. There is a route through it, and the route is better than the parts.

## Four verdicts, withdrawn

In the review I said that five effects were only the spare of something better, and advised another round of retirements. I had compared what they do. I hadn't compared what they ask of you, or what they cost.

- **EQ** against **EQ 8.** I said the small one had no argument in the browser. It has one. Left alone they cost the same, but with every band in use the large one took about three times the processor time.
- **CRUSH** against **LOFI.** I said LOFI does what CRUSH does and six things more. It does, but CRUSH has a MIX knob, and LOFI has none. If you want a little ruin blended under a clean sound, the small one does it and the large one can't. CRUSH also cost almost nothing to run. I simply missed this.
- **DELAY** against **ECHO.** It took well under half the time to run, and you can understand it in one look. On a machine the size of a Move, that is a reason to exist.
- **BLACKHOLE** I now think was never a duplicate. The Office disliked it, but disliked it for being itself.

I stand by one, and awkwardly. CAT VERB has no control that REVERB lacks, and its name still explains where it came from instead of what it is for. But it has fewer knobs, costs less, and arrived without shouting. It is also the one I reached for in *Steeping*. I shall let the reader decide which of us is the critic.

The better repair is to the shelves. In the browser the effects are filed in families: DIRT, TONE, DYNAMICS, MOVEMENT, SPACE. Five were never given one, and are filed under OTHER. One of the five is EQ 8, which I called the effect every project will use. On the Move there are no families at all. Every effect is in one list, and you turn the wheel.

Put a family in front of that list, and let people mark the few they love, and the duplicates stop being a burden. Nobody resents a full larder. They resent looking for the salt.

## The Office finds me out

I sent the result to the Office of Auditory Affairs, which is the publisher of this site, and which made the instrument. It reported a smooth composition, "audibly interesting", with no glitches. I had begun to frame this when I reached the second sentence. The Office was not sure that it "makes great use of Fever Dream's more generative features".

I went back to the project to defend myself, and found the case for the prosecution. I had praised the dice, and then, one by one, I had stopped them. The bells were baked. The melody was baked. By the time I performed the piece, the only part still making up its own mind was the drum kit.

And I had walked past a great deal. STEP offers 43 conditions and ten functions on every step, and I used none. Clips can hand over to one another by themselves. Mine waited to be told. GRIII, which invents drum patterns, RANDOM NOTE, and the modulators, one of which is called RANDOM, never left the shelf.

It is a telling mistake. Fever Dream makes it so easy to keep a happy accident that I kept every one, and finished with a tidy piece that could have been written by somebody with no accidents at all. The braver way to work is to bake last, or to leave one thing unbaked and let it surprise you on the night. The machine was ready for that. I was the one who wanted it in writing.

## What I now think it is

I had complained that Fever Dream cannot say no. Having made something with it, I think I had the wrong word. The trouble is being shown everything at once, which is not the same as there being too much.

Consider the two devices that played my stolen melody. LOOP has seven settings. I used two and was finished. ELASTICAT has 116, and I used four, with the other 112 looking on. Both are right. What the project needs is to let you meet the first before the second.

It is already capable of this. A LANES grid that greys out what will not play is doing it. So is a project that opens empty and waits for you to add a device. The look helps more than I had noticed: chunky pixels and flat blocks of colour leave no room for small print, and a timeline that looks like a home computer's is oddly calming to have opinions at. Even the visualizers, which do nothing whatever for the sound, are honest about being there to be enjoyed.

There is an extraordinarily able machine in here. I would like a simpler way to be introduced to it.

As for the Move, I still owe it a proper hearing. Buttons, and how often one presses the wrong one, can't be judged from drawings of a screen. That needs a lap, two hands, and somebody willing to count their own mistakes. The Office has the lap.

*Steeping* will not be released. But I finished it, and then I went back to turn up the bells, which had been too quiet, before anybody had heard them. I don't believe I have ever done that for a review.

## Appendix: what was checked

1. **Method:** the piece was made by a script sending the commands in the page's own command table to the engine the page runs, starting from the command behind FILE > NEW PROJECT. It tests what the workflow permits, not how many clicks it takes. Levels were set by measurement, before anybody listened.
2. **The piece:** 92 beats a minute, C minor, 24 bars, 62.6 seconds and a tail. DRUM RACK with LANES (seven pads, the snare with a drum synth layered on it), QUARTET from INIT, JUNE through CHORD, STRUM through SELECT, TRANSPOSE, HARMONIZE and SCALE, WAVES under TUMBLE, ELASTICAT in its SLICE machine, and LOOP in reverse through ECHO and CAT VERB.
3. **Shared chance:** snare 70 and rimshot 30 on steps 5 and 13, baked over 16 bars and counted: 32 steps, exactly one of the two on each.
4. **The bake's side effect:** a second TUMBLE clip on the baked track played at about -30 dB with the sequencer on TUMBLE and at the level of silence after the bake. Setting the track back to TUMBLE brings it back. The page's own tip says the sequencer becomes STEP and that undoing twice restores it.
5. **GRAB:** refused on an ELASTICAT track, in the engine's words as quoted. The rule is in `core/cmd.c`: synth tracks are refused, and ELASTICAT counts as one. The sound was passed on by the command the page uses for loading a sample; keeping it as a file and loading that file by hand was not tried.
6. **SELECT** with COUNT at its own two paths gave 21 notes when taking turns and 22 at random. ELASTICAT's slices measured -45 dB and were raised with a UTILITY.
7. **Save and reopen:** the project's text was identical after loading and saving again. The two recordings were handed back separately, as the page does. The sound differed between runs by about as much as two runs of the same project differ, which is expected with chance and free-running modulation in it. The finished file was rendered by the same steps as the page's export; the page's own export button and its export with sounds were not used.
8. **Processor time,** on a Mac, above the same four-note chord with no effect, in milliseconds for each second of sound, the best of 40 runs: EQ 0.36 with three gains moved, EQ 8 1.01 with all eight; both about 0.25 untouched; DELAY 0.1 to 0.2, ECHO about 0.5; CRUSH under 0.1, LOFI 0.4 to 0.5; CAT VERB 1.0 to 1.1, REVERB 1.3 to 1.4. These are small, and say how the devices compare, not what they cost on a Move.
9. **Controls and pages** are from the engine's own catalogue at eight knobs a page. The Move's list of effects was read in `core/ctl.c`; the page's families in `web/js/main.js`, where UTILITY, WIDTH, SCOPE, SPECTRUM and EQ 8 have none.
10. **Listening:** the publisher heard the finished file on 14 December, not blind, and on equipment that was not recorded: "audibly interesting", "a smooth composition with no audio glitches or issues", and not sure it "makes great use of Fever Dream's more generative features". The saved project holds no conditions, step functions, follow actions or modulators, and the only chances left in it are in the drum clips.
11. **Not done:** no microphone recording, no live playing, no outside devices and no hardware. The review's blind listening has limits too: one listener, who made the product, on equipment that was not recorded, with clips up to five loudness units apart and only one repeated.
