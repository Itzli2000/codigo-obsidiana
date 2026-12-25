---
title: "I Built My Own Health App"
description: "My data lived in three apps, and some detail was always missing. In five days I built Tonalli to see it all in one place, and the hardest part wasn't the code."
publishDate: "2026-12-25T12:00:00.000Z"
updated: null
tags: ["react", "nestjs", "postgresql", "product"]
series: { id: "tonalli", part: 1 }
author: "Ariel Molina"
readingTime: 6
image: "../../../assets/blog/building-my-own-health-app.webp"
draft: false
---

My health data lived in three apps. Apple Health brings almost everything together: steps, sleep, energy. I log my workouts in Hevy. And the scale has its own app.

When I decided to improve my health and lose weight, I wanted to track it closely. I like to go step by step: see what's working and what isn't, adjust along the way, and show up to my nutritionist with specific questions. For that, I need the data at hand.

I could do it with the three apps. But it meant jumping from one to another, and something was always missing.

So I built my own. It's called Tonalli, a Nahuatl word tied to vital force and health. The first complete version took five days. This is the first post in a series about how I made it.

## The Missing Detail

Apple Health already centralizes a lot of information, and it does it well. What I missed were the details:

- **From my workouts:** Health knows I did strength training and for how long. It doesn't show me the exercises, the sets or the weight I lifted. That stays in Hevy.
- **From the scale:** weight and body fat reach Health. Muscle mass and other metrics stay in the scale's app.
- **From the overview:** in Health I have to scroll to find my steps, and what shows up first keeps changing. I wanted to open my phone and see the same thing, in the same place, every time.

## What It Does

::figure[tonalli-tour]

Tonalli has five main screens, and each one answers a question. The app is in Spanish, so here are their names with the translation:

- **Inicio (Home):** how am I doing? Weight, body fat, energy, sleep, steps and workouts in a single view.
- **Cuerpo (Body):** how has my body composition changed, week by week?
- **Actividad (Activity):** how much do I move, and how much do I sleep?
- **Entrenos (Workouts):** what did I do in each session, and how am I progressing in each exercise?
- **Informe (Report):** what changed between one period and another?

It's installed on my phone and on my Mac.

Did it change what I do every day? Honestly, no. What changed is that now I see what I need as soon as I open the app, without looking for it.

## How It's Built

::figure[tonalli-system-map]

There are two pieces. The web app is built with React and lives on Vercel. The API is built with NestJS, stores everything in Postgres and lives on Railway.

The web app only draws. Averages, changes and comparisons are computed in the API, so each rule lives in a single place.

The interesting part is that each source arrives in a different way:

- **Apple Health pushes.** Apple has no server I can ask for this data, so the phone sends it with an app called Health Auto Export.
- **We ask Hevy.** Hevy does have an API. Every hour, mine asks it what changed.
- **The scale is uploaded by hand.** I export a file from its app and upload it to Tonalli, about once a month.

## Taking Off the Developer Hat

I built Tonalli with Claude. It wrote almost all the code. My part was to define what the app had to do, which rules it followed and when something was ready.

The original plan was five to seven months, at one session per week. It was a project to learn from and I had very little time, so I decided to build it with Claude. The first complete version was done in five days, from December 18 to 22, 2026.

With the code moving at that speed, decisions were what set the pace. That was the hardest part for me, and also what I'm proudest of in the project.

My reflex as a developer is to start with the stack: which library, which pattern, how it should work inside. Here I had to start somewhere else: what someone who opens this app in the morning needs to see, and what makes it truly useful.

That's where some rules came from that seem obvious until you have to write them down:

- **A day without data is not a zero.** If I didn't wear the watch, that day doesn't lower my step average.
- **Today doesn't count in the averages.** The day isn't over, and at 9 in the morning it would always look like a bad one.
- **If a source stops arriving, the app says so.** An old number that looks new is worse than no number.

None of them depends on React or NestJS. They are product decisions, and if they're wrong, the app is wrong even if the code works.

## What I Understand and What I Don't Yet

I come from frontend, and Tonalli was also an excuse to understand backend and infrastructure with something I use every day.

Today I understand the basics: how a cron job works, how an API connects to its database, how to make a backup. The backend felt more natural, because in the end it's JavaScript, and I'm comfortable there.

Infrastructure is another story. There are many things I only understand on the surface and still need to go deeper into. I didn't use AWS, for example, because the app didn't need it.

## What Tonalli Isn't

- **It's not a product.** It has a single user, me, and there is no sign-up.
- **It doesn't work offline.** It installs like an app, but it needs a connection.
- **It doesn't give medical advice.** It brings the data together and lets me know when something goes outside what I defined. I make the decisions with people who know.

## What's Next in the Series

Each part had its own story, and I'll tell them separately. On the backend side: looking at the real data before creating the first table, syncing with Hevy without asking for everything again, and storing the information so a rule can be fixed without losing anything.

On the frontend side: a line nobody approved that reached production, why my brand colors didn't work for my charts, and a 220 ms animation that swallowed taps.

The code is public: [`tonalli-api`](https://github.com/Itzli2000/tonalli-api) and [`tonalli-web`](https://github.com/Itzli2000/tonalli-web). My data, of course, is not.

I started because I wanted to see my data in one place, and now I do. What I didn't expect is that writing the code would be the easy part. The hard part was defining what it had to do.
