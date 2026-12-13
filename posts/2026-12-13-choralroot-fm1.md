---
title: ChoralRoot FM-1: The Chord Survived the Workstation
deck: An open-source firmware turns a small FM synthesizer into a chord instrument, then keeps going. Its real invention is a looper that records harmonic decisions instead of notes, and almost everything else on the keyboard exists to re-render them.
date: 2026-12-13
subject: ChoralRoot FM-1, version 0.46
tags: [firmware, fm-1, synthesizers, chord instruments, open source, documentation]
rating_status: No overall score: the sound and the physical feel were not assessed. Scoped assessments are in the verdict
basis: ChoralRoot 0.46 run in RemoteFM1, the browser emulator (build 47a2d80), driven by script; its MIDI output traced and its audio output measured with the speakers muted, never listened to. The source and manual at commit 66ea841 (five commits newer), the project's own test suite, and its GitHub issues. No FM-1 was played.
note: Revised on 13 December 2026. The first version of this review was built on the repository and a walk through the manual's first five minutes in the emulator, and spent most of its length on the documentation. This version adds musical workflows tested in RemoteFM1 (Key Mode, voicing, progressions, loops re-voiced and re-sounded while playing, bass, arpeggios, the drums, the sound editor), MIDI traces, audio measurements and the project's GitHub issues, and gives the documentation findings and test counts their proportion, most of them in the appendix. The first version is kept in the site's history on GitHub.
disclosure: Thaddeus Nettle is a fictional critic. This AI-assisted satirical review is published by the creator of ChoralRoot, who also makes RemoteFM1, the emulator it was tested in, and publishes this site. ChoralRoot is built on the work of many others, credited below. It was not played on an FM-1 and its sound was not judged.
---

![The FM-1 as drawn by RemoteFM1, holding D minor 7: the screen reads Dm with an orange 7 over the notes D4 F4 A4 C5, and the keys involved are lit](img/reviews/choralroot/panel-dm7.webp "ChoralRoot 0.46 in RemoteFM1, holding D minor 7. Captured for this review.")

## The little keyboard with imperial ambitions

The M-VAVE FM-1 is a small FM synthesizer with twenty-seven keys, eight knobs, fourteen buttons and a square colour screen the size of a coaster. One user, writing on the project's issue tracker, calls it "a $60 FM synth", and I see no reason to argue with the price or the description. Its stock firmware treats those twenty-seven keys as a keyboard, which is to say it expects you to know where the chords are.

ChoralRoot replaces its firmware and gives it a profession. The left end of the keyboard says what kind of chord you want; the rest says which one; the instrument builds it, voices it and names it. The idea belongs to the Telepathic Instruments Orchid, and ChoralRoot says so in its first paragraph. What it does with the idea afterwards is its own, and considerably larger.

I approached this with the suspicion I reserve for anything that promises to make harmony easy. Harmony is supposed to cost something. I keep a Commodore 64 in my study precisely as a reminder that limits are where taste is formed, and an instrument that removes the limit is, in my experience, usually removing the taste along with it. I was prepared to be gracious about ChoralRoot as a convenience. I was not prepared for it to have an argument.

## Harmony without the paperwork

The convenience comes first, and it is thorough. Switch on Key Mode, choose C, and a single finger on each white key gives you the seven chords of the key, each with its correct quality: C, D minor, E minor, F, G, A minor and B diminished. I traced it. Press a black key, which in C has no chord of its own, and ChoralRoot does not refuse or guess: C sharp gives a C suspended fourth. That is a small and rather tasteful decision. A wrong note is turned into an unresolved one, which is the most forgiving kind of wrong.

Turn KNOB 1 while holding a chord and it walks through the inversions. D minor 7 went D F A C, then F A C D, then A C D F, then C D F A, each click lifting the lowest note an octave, each turn the other way bringing the top one down. LOCK holds a chord type so a hand is free; the extension keys add sevenths and ninths on top.

![D minor 7: Dm with an orange 7 over D4 F4 A4 C5](img/reviews/choralroot/screen-dm7.webp "Two keys: MIN and m7 held, D4 pressed.")
![LOCK on, A minor 9, with lock at the top right](img/reviews/choralroot/screen-lock-am9.webp "LOCK holds the minor; a tap adds the 9.")
![The progressions page: Prog 3 of 16, Neo Soul, between Jazz ii-V-I and Gospel Walk](img/reviews/choralroot/screen-prog-page.webp "The Ripchord-style progressions: sixteen slots, six filled at the factory.")
![Fm9 from the Neo Soul progression: F2 G#3 C4 D#4 G4, the bass note in orange](img/reviews/choralroot/screen-prog-fm9.webp "One key from Neo Soul: F minor 9, spread as a pianist would play it.")

Does any of this make a musician more adventurous, or merely more fluent in the obvious? Mostly the second, and I say so without contempt, because fluency in the obvious is what most people asking for a chord instrument actually want. The chord keys, left alone, produce close triads in root position within a single octave. Every chord I traced from them sat between C4 and F5 with its root at the bottom. The voicing knob rotates those notes; it does not spread them. I looked through the manual and the design documents for a spread or drop voicing and did not find one.

And here the instrument quietly contradicts itself, to its credit. ChoralRoot also has a second keyboard, in the manner of the Ripchord plug-in, where each key plays a whole stored chord. Its factory progressions are voiced by someone who has sat at a piano. The one called Neo Soul plays E flat major 9, F minor 9, G minor 7 and A flat major 7, five notes each, with the bass alone down in the second octave and the rest spread above it. The one called Pop Four puts its bass notes where a pianist would, so that G arrives over B and C over E. The firmware's own progressions are better voiced than anything its chord keys will make by default. I cannot decide whether this is an oversight or a lesson plan. Either way, the progressions show what one might ask of the voicing knob, and the knob does not yet answer.

There are doors for the curious. A Free play style lets chord keys reshape a chord that is already sounding. Secret chords are hidden behind combinations of keys, as on the Orchid. Twenty-three scales include Barry Harris's sixth-diminished, added, according to the issue tracker, because a user asked for it. ChoralRoot will not make you a harmonist. It will stop harmony being your excuse.

## A looper that remembers the idea

This is where my suspicion gave way, and I resent it a little.

Most loopers remember one of two things. An audio looper remembers the sound: change your mind about the synthesizer and you must play it again. A MIDI looper remembers the notes: change the synthesizer freely, but the voicing you played is the voicing you are stuck with. ChoralRoot's looper remembers neither. It records the chord, meaning the root and the kind of chord, and works out the notes each time it plays.

I recorded four chords with one finger each, in Key Mode: C, A minor, F, G. Then, while the loop played, I turned the voicing knob two clicks. Every chord in the loop moved at once. The C that had been C E G came back as G C E, the A minor rose to E A C, and so on round the loop, without a note being re-recorded. Then I changed the chord sound's engine, from the virtual analogue to the CZ-1, while it was still playing. The MIDI it sent was identical before and after, chord for chord. The audio was not: its spectral centroid, a rough measure of brightness, fell from about 1,700 Hz to 1,200 Hz, and its level rose by about 4 dB. Same progression, different instrument, no second take.

![The looper armed: Loop 1, Rec · Overwrite, rec: play to start](img/reviews/choralroot/screen-rec-armed.webp "REC arms the loop; recording starts on the first chord.")
![The loop just recorded: Loop 1, loop recorded](img/reviews/choralroot/screen-loop-recorded.webp "REC again: recorded, and playing at once.")

What the loop keeps is a harmonic decision, and everything else on the instrument, the voicing knob, seven synthesizer engines, the bass part, the arpeggiator, is a way of rendering that decision again. That is the central idea of ChoralRoot, and it is not the Orchid's. It is closer to a composer's sketch than to a recording: the progression is fixed in ink, the orchestration in pencil.

There is a cost, and the documentation is honest about it. The loop, the looper's documentation says, stores its roots absolutely, so it will not follow a change of key; that is a choice, and a defensible one, since a recorded progression should not change its mind because you touched the tonic. The loop editor, which I read about but did not test, offers per-step voicing, ratchets and conditional steps that play on alternate passes, which is to say the looper has been reading the manuals of rather more expensive drum machines.

## Seven engines in search of a keyboard

Hold OPT and turn PRESETS and the engines pass by: FM6, FM TONE, VA, CZ-1, P5, WHEEL and GRAIN. The virtual analogue has 25 presets, the CZ-1 64. Several are borrowed, with credit, from Kerem Kilic's Melodee firmware: the FM6 engine, which renders DX7 voices as Dexed does, the CZ-1, and a Prophet-5 model with 115 of Sequential's factory programs. FM TONE is modelled on Elektron's Digitone and imports its sounds.

Seven engines on a keyboard with eight knobs is, on its face, a menu attached to a recorder. The sound editor answers by being the one dense place on the instrument and admitting it. Seven buttons become seven groups, OSC, FILT, ENV, LFO, MOD, FX and MIX, each a few screens of four values, and SELECT walks through every value in a group. From the pad called LUSH PAD I pulled the cutoff from 955 Hz to 306 Hz and raised the resonance to 22 percent; the name grew an asterisk, and the measured brightness of the output fell from about 1,500 Hz to 950. The editor works. Whether the result sounds lush is, I am told, a question for ears.

![The engine picker: VA, 25 presets, between FM TONE and CZ-1](img/reviews/choralroot/screen-engine-va.webp "Hold OPT, turn PRESETS: the engines.")
![The editor's filter page on LUSH PAD*: cutoff 306 Hz, resonance 22%](img/reviews/choralroot/screen-editor-filter.webp "The sound editor, with the change unsaved.")

Then I turned PRESETS one click away and one click back, and LUSH PAD returned at 955 Hz. The edit was gone, with no question asked. The manual says this will happen, in two places. It is how a great many hardware synthesizers behave, and I would still prefer a machine that remembers my afternoon as carefully as it remembers my chord progression. The looper has an undo for an overwritten loop. The sound editor has a warning in the troubleshooting chapter.

## The accompaniment has acquired opinions

Turn the bass on and a second part follows the chords two octaves down: A2 under A minor, F2 under F, on its own MIDI channel. Turn on the performance mode called Arp 2 Octaves and a held A minor climbs A, C, E twice over in even eighth notes, 250 milliseconds apart at 120 beats a minute, and starts again.

The drums are the newest and most charming addition. There is no grid of steps to program. Instead there is a map, borrowed from Mutable Instruments' Grids, of twenty-five drum patterns on a five-by-five square, and you move a dot across it with two knobs. The beat at any point is a blend of the four patterns around it. I measured the change in the only way open to a critic who has agreed not to listen: counting the hits. At the centre of the map, 21 in four seconds. Moved up and to the right, 16, falling in different places in the bar. A Chaos knob adds hits at random, new each bar. The sounds come from CoralFlower, a fork of ChoralRoot, which is the sort of family tree one finds in open source and nowhere else.

![The arpeggiator page: Arp 2 Octaves, 1/8, Up, gate 70%, swing 50%](img/reviews/choralroot/screen-perf-arp.webp "PERF: the ways to animate a held chord.")
![The drums' Beat page: the Grids map with its dot, and the bar the kick, snare and hats play](img/reviews/choralroot/screen-drums-beat.webp "The drums: move a dot across a map of patterns.")

Do these parts make one instrument or a household? They make one, mostly, because they share the harmonic decision. The bass takes its root from the chord, the arpeggio takes its notes from the chord, the drums, the manual says, start with the loop and keep to its bars. The drums are never recorded into a loop, which is consistent: they are weather, not furniture. The coherence is in the architecture, not the faceplate, and the faceplate is where the trouble starts.

## The cost of ambition

The FM-1's buttons are printed for the firmware ChoralRoot replaced. So every button has two names: the one on the plastic and the one ChoralRoot gives it. SEL is KEY, ARP is PERF, GLO is OPT. Open the sound editor and the same buttons acquire a third set of names, OSC, FILT and the rest. The manual uses ChoralRoot's names. The screen, which one might expect to settle the matter, mixes them: the KEY layer's hint line says `GLO: play`, the arpeggiator's says `ARP: on/off`, and the engine picker says `OPT + PRESETS`. All three are, in a sense, correct. A player learning the instrument must hold all three in mind, on a keyboard whose great promise was that they would not have to think about theory. The theory has been replaced by a glossary.

State is the other cost. A small keyboard means modes, and modes mean things that are true but not visible. During my session a knob stopped one click short and left the keyboard on Full, where every key plays a single note. The home screen showed `A#` and two note names; it did not say Full. I found my way back through the KEY layer's second page. A player in the middle of a song might find it less amusing.

None of this is carelessness. It is the arithmetic of a 27-key instrument asked to do the work of a workstation: a chord engine, a looper with five recording modes and ten slots, seven synthesizer engines, bass, arpeggios, drums, MIDI over USB and Bluetooth, MIDI in on a TRS jack, USB audio recording. The voices are budgeted too: eight on one core, four for the Prophet-5, more with the second core on. Thirty-one issues from users are open as I write, among them screens that wash out on newer FM-1 units, which the developer has no unit to test.

## An unusually responsible act of vandalism

Replacing a product's firmware is a kind of vandalism, and ChoralRoot commits it with the manners of a conservator. The web installer checks each file's SHA-256 before writing, backs up your sounds and loops first, and refuses to install over firmwares it cannot identify or knows to be risky; the README records an FM-1 bricked by an install over another firmware, Sloop, and says so plainly. Since 0.16 an interrupted install returns to update mode, and repeated crashes start a yellow SAFE MODE that leaves your data alone. I ran the project's own test suite at the reviewed commit and it reported no failures.

It is also, conspicuously, not the work of one person, and it says so at length. The platform and the original engines are Leo Kuroshita's Felucca. Kerem Kilic's Melodee supplied the FM6, CZ-1 and Prophet-5 engines, the two-core audio and much else. Charles Vestal's Velo and MONK-1 found velocity and aftertouch in keys the stock firmware never read them from. The drums are Emilie Gillet's Grids and FicusFicusov's CoralFlower. genkigenki ported it to the SMK-37 keyboards; flariut contributed ten fixes; geekbleek improved the Bluetooth. Users asked for scales, longer glides and named chords and, in the issue tracker, got them. A $60 keyboard with a borrowed idea has become a small public works project. That is, I think, the most interesting thing ChoralRoot demonstrates: what an inexpensive instrument can become once its owners are allowed to finish it.

## The manual has missed several meetings

The manual is enormous and mostly excellent; its walk-through of the first five minutes is so exact that a script could follow it, and one did. But it has fallen behind its instrument in two places a reader will notice. Its first chapter says flatly that the FM-1's keys do not sense velocity, while version 0.24 added velocity and aftertouch through an option called Key Touch, which the manual never mentions and which the developer told a user on the issue tracker is "already in there". And it opens with a single paragraph of more than 500 words listing what each of twenty-two releases brought, before it says what the manual is for. The README's own list of what is new stops at 0.29. These are an evening's work, and the instrument has earned the evening.

## The verdict

Who is ChoralRoot for? The songwriter who hears chords before they can play them will find it liberating, and the producer who wants a small box that sends chords, bass and arpeggios down separate MIDI channels will find it useful. The pianist who already voices chords well will find the chord keys plain and turn instead to the progressions. The sound designer will find seven engines and an honest editor, and will learn to press SAVE. Trying it costs little: it installs from a web page, runs in a browser emulator first if you prefer, and the README describes the way back to the stock firmware. It also runs on M-VAVE's SMK-37 keyboards.

I set out expecting a convenience and found an argument: that the thing worth recording is the decision, not the performance, and that a small instrument can let you revise everything about a progression except its meaning. The argument is carried by a looper, a voicing knob and seven engines, and it holds. What does not yet hold is the language around it: three sets of names for one set of buttons, and a manual that has fallen behind its instrument.

No overall score: I have not heard it, and nobody has put it under my fingers. Within what I could assess:

- **Interaction architecture**, observed in the emulator: 7 of 10. The layers and the harmonic design are coherent; the vocabularies and hidden modes cost it.
- **Musical flexibility**, harmony, loops and MIDI only, sound excluded: 8 of 10. A looper of decisions is a genuinely good idea, well carried out. The chord keys' voicings are plainer than the progressions show they could be.
- **Documentation**: 6 of 10. Thorough, exact where it matters, behind where it shows.
- **Engineering**, the test suite as run, install safety and recovery as documented: 8.5 of 10, with open issues on newer hardware noted.

These are editorial scores for parts of the instrument and do not add up to a whole. Whether the whole sounds as good as it thinks is the one question I could not answer.

Most loopers remember what you played. This one remembers what you meant.

---

## Appendix: the investigation

This part is not Thaddeus. It records what was done, so the review above can be checked.

**Versions.** The emulator runs ChoralRoot 0.46 built from commit 47a2d80. The source, manual and tests were read and run at commit 66ea841, five commits newer. Every executed result below is from 47a2d80 in RemoteFM1.

**How it was tested.** RemoteFM1 was driven by script through its own panel interface (keys, buttons and knobs), with a few knob turns made by mouse. MIDI was read from the firmware's MIDI output. Audio was tapped from the emulator's output with the speakers muted and measured (level, spectral centroid, note energies); nobody listened to it. Screens are exact captures of the 240 by 240 display. No FM-1 was used, so nothing here describes the feel of the keys, the latency of the hardware or the sound.

**What was traced.**

1. Key Mode in C, one root key each: C E G, D F A, E G B, F A C, G B D, A C E, B D F; C#4 gave C F G.
2. Voicing on a held D minor 7: D F A C, F A C D, A C D F, C D F A; one click below zero: C D F A with the top note down.
3. Progressions: Pop Four's first eight keys gave C2 E3 G3 C4 E4, B2 G3 B3 D4 G4, A2 E3 A3 C4 E4, F2 F3 A3 C4 F4, E2 G3 C4 E4 G4, G2 G3 B3 D4 G4, F2 F3 A3 C4 E4, G2 G3 C4 D4 G4. Neo Soul's first four: D#2 G3 A#3 D4 F4, F2 G#3 C4 D#4 G4, G2 F3 A#3 D4 G4, G#2 G3 C4 D#4 G#4.
4. Loop of C, Am, F, G recorded and played; voicing +2 during playback gave G4 C5 E5, E5 A5 C6, C5 F5 A5, D5 G5 B5. Chord engine changed from VA to CZ-1 during playback: MIDI unchanged; spectral centroid about 1,718 to 1,200 Hz, RMS −27.3 to −23.5 dBFS.
5. Bass on channel 2: A2 and F2 under A minor and F. Arp 2 Octaves at 120 BPM: A4 C5 E5 A5 C6 E6 at 250 ms intervals.
6. Drums, Club kit: 21 onsets in 4 s at the map's centre, 16 at X 80 / Y 80, 17 with Chaos at 39%. Onsets were counted from jumps in short-term level, a crude detector.
7. Sound editor on LUSH PAD: cutoff 955 to 306 Hz, resonance 22%; centroid about 1,499 to 952 Hz. After PRESETS one click away and back, the cutoff read 955 Hz again.

**Read, not tested.** The loop editor's per-step voicing, ratchets and conditions; loops storing absolute roots; drums never recorded in a loop and starting with the loop; the five record modes; the voice budget; the installer's safety measures. No spread or drop voicing mode was found in the manual or design documents; that is the result of a search, not proof of absence.

**Reported by others.** The GitHub issue tracker had 62 issues from people other than the developer (31 open, 31 closed) and 14 merged pull requests from four contributors. Reported and not reproduced here: newer FM-1 units with washed-out or blank screens (#78), the stock updater failing over 0.41 (#51), per-drum Drive inaudible, fixed on main but not yet released (#65). The phrase "a $60 FM synth" is from a user's comment on issue #18. Users confirmed some fixes themselves, among them the CZ-1's clicks in 0.19 (#2, #3). Outside GitHub, a standard web search found almost nothing independent; one MatrixSynth post from 13 October 2026 embeds a video of the firmware, which was not watched.

**Run.** The project's ChoralRoot test suite at 66ea841: no failures, about 45 seconds on a Mac, including 3,139 checks on the chord engine, 491 on the looper, 324 on the settings and 16,143 on the boot stub.

**Credits, as the project states them** (README.md and LICENSING.md): Felucca by Leo Kuroshita, Hügelton Instruments (platform and engines); Melodee by Kerem Kilic, Ellic Studio (FM6 through Dexed and MSFA, CZ-1, Prophet-5, two-core audio, USB audio, Bluetooth MIDI); Velo and MONK-1 by Charles Vestal (velocity and aftertouch); Grids by Emilie Gillet, Mutable Instruments (the drum map); CoralFlower by FicusFicusov (the drum synth and two kits); SLOOP by isod89 (48 kHz USB audio, the limiter design); genkigenki (SMK-37 port); flariut (ten fixes); geekbleek (Bluetooth); Rosen (Prophet-5 groundwork); Ripchord as the model for the progressions; and others listed in LICENSING.md.

**Not assessed.** Sound quality, the physical keys and knobs, hardware latency, Bluetooth and USB audio in use, long-term reliability.
