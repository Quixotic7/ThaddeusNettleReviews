---
title: ChoralRoot FM-1: The Chord Survived the Workstation
deck: In eight weeks a chord instrument for a small keyboard grew seven synth engines, a looper, drums and Bluetooth. The two-key chord at its heart came through untouched. The manual did not.
date: 2026-12-13
subject: ChoralRoot FM-1, version 0.46 (commit 66ea841)
tags: [firmware, fm-1, synthesizers, chord instruments, open source, documentation]
rating_status: Unrated: nobody played it or heard it for this review
basis: The ChoralRoot FM-1 repository at commit 66ea841 (version 0.46): the README, the manual, the release notes, the settings code. Its own ChoralRoot test suite was run on a Mac. No FM-1 was used, nothing was heard, and the browser version on RemoteFM1 was not tried.
disclosure: Thaddeus Nettle is a fictional critic. This AI-assisted satirical review is published by the creator of ChoralRoot, who also publishes this site. ChoralRoot is built on Felucca by Leo Kuroshita and on engines by others, credited in its README. Based on reading the repository and running its tests; no hands-on testing was performed.
---

ChoralRoot makes one promise, and it is a good one. The left end of the keyboard says what kind of chord you want. The rest of the keyboard says which one. Hold the black key marked for major, press D, and the instrument builds D major, voices it, and writes `DM` on the screen. Two fingers, one chord. The idea comes from the Telepathic Instruments Orchid; ChoralRoot puts it on the M-VAVE FM-1, a small 27-key synthesizer, by replacing the FM-1's own firmware.

That was the promise in October. The repository's first commit is dated the 5th of October 2026 and its latest the 28th of November. Between them sit 820 commits, and the version number climbed to 0.46. In that time the chord instrument acquired seven synthesizer engines, among them a Prophet-5 model with 115 factory programs and a four-operator FM engine modelled on the Digitone. It also acquired a bass part, strums and arpeggios, a looper with ten slots and five ways to record, a drum machine, MIDI over Bluetooth, USB audio, and a version that runs on the Ableton Move. Eight weeks.

The question with a project like this is never whether the features are there. They are, in quantity. It is whether the first idea is still standing when they arrive.

## The gesture survives

It is. I can say this with some confidence because the manual's chapter called "The first five minutes" is the best thing in the repository, and I had expected to be bored by it. Switch on, press a key, hold a chord key and press a root, and the manual tells you exactly what the screen will say at each step: `D`, then `DM`, then `D4 F#4 A4`. It explains why a major chord gets a capital M (so it cannot be confused with the single note D). It shows LOCK, which keeps a chord type held so one hand is free, and voicing, and layers, and a loop, in about fifty lines. Every one of the later additions is reached from there without disturbing it.

The layers are the reason. Six buttons each own a screen of extra controls, and they all follow the same three rules: a tap switches the thing on or off, a hold opens its screen and leaves it open, and OCT- closes it. Most importantly, the chord keys keep their job in every one of those screens but one. You can be deep in the effects and still play. That is a design that has decided what matters and protected it, and at 0.46 the protection is still in place. I counted one exception to the tap rule (SEQ's tap does something different depending on where you are), which is one more than I would like and a great deal fewer than I expected.

There is a cost the project cannot avoid and does not hide. The FM-1's buttons are printed for the stock firmware, and ChoralRoot gives most of them other jobs. The button printed SEL is KEY, ARP is PERF, ENV is BASS. The instrument is performing in another production's costumes, and the manual says so on its first page and suggests a sticker sheet. I would prefer stickers to footnotes, but nobody asked me to print them.

## The manual has forgotten who it is talking to

Here my patience, which had been holding up well, is asked to do too much.

Before the manual says what it is for, it says what every release from 0.27 to 0.46 brought. It does so in a single paragraph of more than 500 words, linking 22 sets of release notes, beginning at the present and walking backwards: "0.43 plays as 0.42 on the FM-1", "0.28 is 0.27's firmware with the Digitone importing of the web pages". This is a changelog wearing the manual's coat. A returning player may find it useful. A new player, the person that same paragraph's last sentence says the manual is written for, has to climb over it to reach the instructions.

Worse, the manual's own words have fallen behind the instrument. Its first chapter states plainly: "No velocity. The FM-1's keys do not sense it." The release notes for 0.24 say that all 27 keys now sense velocity, with an option called Key Touch to switch it on, and the settings code reads and stores that option (`firmware/src/cr_settings.c`). I searched the manual for "Key Touch" and did not find it. So the documentation states one thing and the code and release notes another, and the code is the one I would believe. A manual of 2,854 lines that is wrong about one of the first things a player might ask is a manual that needs one more evening, not a rewrite.

The README shows the same drift on a smaller scale. Its list of what is new stops at 0.29. The manual is on 0.46. Between them, seventeen versions came out, bringing drums, Bluetooth MIDI, chord progressions and the Ableton Move version. The manual mentions them; the README mentions none of the four.

For the curious, the drift reaches the code too, though no player will ever see it: the Key Touch setting is stored in spare bits of a field named `bass_on`. Old houses keep their spare keys in odd drawers.

## What I did not expect to admire

The safety engineering. Installing firmware on a cheap keyboard is the sort of thing that goes wrong, and the README is unusually frank about how: an FM-1 was bricked by an install over another firmware, and others by a run of Felucca betas. ChoralRoot's response is a list of measures that grows more impressive the longer one reads it. The web installer checks each firmware file's SHA-256 before writing it. It saves a backup of your sounds, loops and settings first. It refuses to install over firmwares it cannot identify, and the README explains why. Since 0.16 an interrupted install comes back in update mode, so pressing Install again finishes the job. If ChoralRoot crashes twice in a row within 30 seconds of starting, it starts in a yellow SAFE MODE that plays factory sounds and leaves your stored data untouched.

None of this makes a chord sound better. All of it makes a musician more willing to try one. I have no joke for this section, and I find I do not want one.

I ran the project's own ChoralRoot test suite at the reviewed commit. It finished in 45 seconds on a Mac with no failures reported: 3,139 checks on the chord engine, 491 on the looper, 324 on the settings and 16,143 on the boot stub, among others. That proves the code agrees with its own tests. It does not prove the tests ask the right questions, and it says nothing about how anything sounds. I have not heard it. I would like to.

## The verdict

ChoralRoot is an instrument that has grown at an alarming rate and kept its manners. The two-key chord is as direct at version 0.46 as the first five minutes promise, and the rules that let seven engines and a looper live around it are simple enough to state in three lines. The project is also honest about what it has not finished: matching the Orchid's secret chords and factory patterns is listed as open, and the patterns ship as stand-ins labelled as such.

What has not kept up is the writing that introduces it. The fix is small and clerical: move the version history out of the manual's first paragraph, and correct the line about velocity. Then the manual will be as good as its fifth minute.

I decline to score an instrument I have neither played nor heard. I will say that I went looking for the place where the workstation had swallowed the chord, and it is not there.
