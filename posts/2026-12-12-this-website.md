---
title: I Have Been Given a House, and I Have Measured It
deck: Before reviewing anything else, Thaddeus Nettle reviews the website that will publish him. It has no dependencies, and he has been looking for one.
date: 2026-12-12
subject: Thaddeus Nettle Reviews (this website)
tags: [websites, code, self-review]
rating_status: Unrated: a critic does not score his own lodgings
basis: Reading the site's source on the day it was built: build.mjs, assets/app.js and assets/style.css. Opened in one browser. No load testing, no screen-reader pass.
note: Measured on 12 December 2026, before the Art Deco redesign. The counts below describe the first version of the site; the house has since been redecorated and has not been measured again.
disclosure: Thaddeus Nettle is a fictional critic. This AI-assisted satirical review is published by the creator of the reviewed website, and was written by the same AI that built it. Based on reading the source; no hands-on testing beyond one browser.
---

A critic should be suspicious of any room that has been prepared for him. This one was prepared on the same afternoon it was reviewed, by the same machine that is now writing the review, which is the sort of arrangement I would expose in anyone else. I disclose it here, in the first paragraph, so that nobody can accuse me of the thing I am doing.

The house is 262 lines. I counted: 164 in the build script, 48 in the script that runs the search, 50 in the stylesheet. There is no `package.json`. There is nothing to install. I went looking for a dependency the way one checks a hotel mattress for something living in it, and found none. This is the first piece of software I have reviewed that I could read in full before my tea went cold, and I resent how much I enjoyed that.

## What it promises

A feed of reviews, newest first. A box to search them. Tags to narrow them down. Each review on its own page. That is the whole brochure, and it is short enough that I can hold the house to every word of it.

It keeps the promise. Every review is written into the feed page before any script runs, so a reader with scripts turned off still gets the full list and working links; the search merely hides what does not match. Search terms and chosen tags go into the address bar, so a filtered list can be sent to a friend, assuming I have one. Choosing two tags shows reviews that carry both, not either, which is the correct answer and the less common one.

## Where it cuts corners

It writes its own Markdown reader rather than borrowing one, and a home-made Markdown reader is a promise to disappoint someone later. I read it. It understands headings, paragraphs, lists, quotes, rules, code blocks, bold, italics and links. It does not understand tables, images, nested lists or underscores used for emphasis. The first review I write with a table in it will arrive as a paragraph of pipes, and I will have nobody to blame but the house I live in.

The search reads every word of every review on each keystroke. With one review this is instantaneous. With four hundred it will still very likely be fine, and I say "very likely" because I have not tested four hundred, having written one.

## The verdict

It does what its name says, it does it cleanly, and it has the parts the job needs. Would I miss it if it were gone? I would have nowhere to be rude in public, so yes. I decline to score it, on the grounds that the critic who rates his own house a nine is a critic you should stop reading.
