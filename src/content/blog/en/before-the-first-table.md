---
title: "Before the First Table"
description: "Before writing any code for my health app, I exported a week of real data and went through it. I found repeated workouts, misleading averages and units I didn't expect."
publishDate: "2026-12-30T12:00:00.000Z"
updated: null
tags: ["data-modeling", "postgresql", "backend", "product"]
series: { id: "tonalli", part: 2 }
author: "Ariel Molina"
readingTime: 6
image: "../../../assets/blog/before-the-first-table.webp"
draft: false
---

The first stage of Tonalli, my personal health app, ended without a single line of code. What came out of it was a document with answers.

Tonalli brings together data from three places: Apple Health, Hevy, where I log my workouts, and my scale's app. Before deciding how to store it, we had to see how it really arrived.

## How I Did It Before

Before I had the app, I was already doing this tracking by hand with Claude:

1. I opened the Health app on my phone and exported everything. It doesn't let you choose: it exports 100% of the data, and the file is very heavy.
2. I uploaded that file to Claude.
3. I exported the weigh-ins from the scale's app and uploaded them too.
4. I asked it to download my workouts from Hevy, which I had already connected with my API key.

It worked, but it was a bit tedious. That's why I built the app.

Doing it by hand had one advantage: I already knew my data. What was missing was turning that into rules a program could follow.

## A Week of Real Data

I exported seven days of Health data and my Hevy history. Claude analyzed the files and, with the results, we answered a list of questions: which unit each thing arrives in, which time zone, what comes repeated and what comes empty.

To get the data out of the phone I use an app called Health Auto Export. Understanding it was the most frustrating part of this stage. While it prepared the first files, which were huge, it had to stay open. If I pulled down the notifications or switched to another app, the whole process was lost and I had to start again.

There was a reason for the size: without grouping, seven days were 628,000 records. Roughly one per second.

To see how much I walked in a day, I don't need to know what happened in every second. The first decision came from there: ask for the data already grouped by day.

## What the Data Said

::figure[tonalli-sources]

### The Same Workout Arrives Twice

When I finish a strength session, Hevy saves it and also writes it to Health. If the app reads both sources and adds them up, I trained twice as much.

Throwing away one of the two copies doesn't work either, because each one knows something different. Hevy has the exercises, the sets and the weight I lifted. Health has the calories and the heart rate.

The rule ended up like this: if a strength workout in Health overlaps in time with one from Hevy, they are the same workout. In Postgres, that comparison is a single expression:

```sql
tstzrange(hevy.started_at, hevy.ended_at)
  && tstzrange(health.started_at, health.ended_at)
```

The `&&` operator asks whether two ranges overlap.

### The Weight "of the Day" Was an Average

Some days have two weigh-ins, one in the morning and one at night. When it groups by day, Health Auto Export gives you the average of the two.

It's a reasonable number, but it wasn't the one I wanted. To compare one day with another, I use the morning one. So weight is the exception: it arrives ungrouped, and the app takes the first weigh-in before noon.

This wouldn't have caused any error. The chart would look fine, with numbers that were believable and wrong.

### Energy Came in Kilojoules

This one did surprise me. In the Health app I've always seen kilocalories, and the file arrived in kilojoules. That's what Health Auto Export sends unless you ask for something else.

2,092 kJ is 500 kcal. If you store the number without looking at the unit, it looks like you burned four times more that day.

Today the app converts kilojoules, and if a unit it doesn't know arrives, it ignores that value. I prefer a gap to a made-up number.

### A Time With an Odd Space

Some dates came in 12-hour format, and the space before "am" or "pm" wasn't always a normal space. It was another character, `U+202F`, which looks almost the same on screen. A program that expects the usual space can't read that date.

### What I Don't Need Doesn't Leave the Phone

Health stores many more categories than my app uses, and the export included them. We set up the automatic exports to send only what Tonalli uses. If a piece of data never reaches the server, there's no need to protect it there.

## What the Sample Didn't Show

Going through the data first helped a lot, but it didn't catch everything.

I exported the Health sample by hand, and by hand you can mix several types of data. Each automatic export accepts only one type. The plan said two, and we ended up with three.

Something similar happened with Hevy. We looked at the file you can download from its website and left the API for later. When the time came, one of its responses had a wrapper that the others don't have. The tests passed, because they used a fake response built on our own assumption. It failed when I saved the real key.

A sample only answers for the path it took. If the data is going to arrive another way, you have to test that way.

## Where It Ended Up

Today the workouts and the Health data arrive on their own. I still upload the scale's file by hand, for the metrics that don't go through Health. Later I'll look for a way to automate it; for now it's more than enough.

I took two steps out of that manual process. And since I no longer move the full Health file around, I also save data and tokens.

## What I'm Taking Away

This order is sticking with me, at work too. When I'm asked to build something, I now start by analyzing it, defining it and thinking about the product before writing code.

If you're going to build something with data that already exists, this is what I'd tell you:

- **Get the real information.** The documentation tells you what should arrive. A real file shows you what does.
- **Cross-check it.** Compare one source with another and see if it all makes sense. If something doesn't add up, decide how to correct it before storing it.
- **Be clear about what you need.** You, or whoever is going to use the app. The weight average was calculated correctly; it just didn't answer my question.

Don't jump into writing code just because. Things will always come up along the way, and then you adapt, decide and iterate. But with a well-defined base, it's much easier.

The code for these rules is in the repository: [`hae-units.ts`](https://github.com/Itzli2000/tonalli-api/blob/main/src/health-data/hae-units.ts) for the units, [`hae-date.ts`](https://github.com/Itzli2000/tonalli-api/blob/main/src/health-data/hae-date.ts) for the dates and [`workouts.repository.ts`](https://github.com/Itzli2000/tonalli-api/blob/main/src/workouts/workouts.repository.ts) for the repeated workouts.
