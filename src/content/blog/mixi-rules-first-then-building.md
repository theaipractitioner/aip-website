---
title: "MIXI set the AI rules first. People who had never coded built tools later."
seoTitle: "MIXI set its AI rules first, then staff built their tools"
publishDate: 2027-01-08
author: "Tim Parkin"
excerpt: "A Japanese games company gave everyone ChatGPT and clear rules on confidential information. About a year later, a colleague who had never coded built a working trial system in a week."
category: "Case Study"
heroImage: ../../assets/blog/mixi-rules-first-then-building.png
heroImageAlt: "A person using a soldering iron on a small circuit board, with cables, pliers and a computer fan on the table"
shareImage: /blog-share/mixi-rules-first-then-building.png
tags: ["ai-rollout", "governance", "japan"]
readingTime: 4
featured: false
---

People who have never written code can now build small tools for their own work. One Japanese company suggests that what makes this safe to allow is the order in which you do things.

MIXI makes the mobile game Monster Strike, the photo app FamilyAlbum and a talking robot called Romi. Its experience appears in [a customer story published by OpenAI](https://openai.com/business/customer-stories/mixi-codex/) on 14 December 2026.

## Read the source first

OpenAI sells the two products in the story: ChatGPT, and Codex, its tool for building software. It chose the company, the quotes and the examples. Every figure comes from MIXI or OpenAI, and nobody outside has checked them.

MIXI is also a technology company with plenty of engineers nearby. Most employers do not have that. We are interested in the sequence, which does not depend on being a games company.

## What they did, in order

**First came rules and a general tool.** In March 2025 MIXI gave ChatGPT Enterprise to the whole company. It set rules for security and for handling confidential information, so that people knew what they were allowed to do.

**Then came a year of ordinary use.** Staff used it to speed up everyday tasks. Meanwhile, the company evaluated AI-assisted coding.

**Building came last.** In spring 2026, use of Codex began to spread across teams. Chief AI officer Tatsuma Murase says people in the president's office, legal, intellectual property and HR now build tools for their own work and share them.

The story says that being used to ChatGPT made Codex feel like a natural next step. By the time people were building things, they had been working with AI, and with the rules, for about a year.

## The person who had never coded

The main example is a trial in housing for older people. Some older adults do not notice when a room is getting too hot. MIXI and its partners want to know whether a spoken reminder from the robot encourages residents to turn on the air conditioning.

The system was built by an employee on the business side who had never written code. With guidance from Codex, they connected the robot to a temperature and humidity sensor, bought parts in Tokyo and put the hardware together.

The software prototype took one day. The whole system was ready to test in about a week, including the time needed to find the parts.

Two things are missing. The story gives no result from the trial, so we do not know whether the reminder works. It also gives no cost.

## What they added as more people built

This is the part we would copy. As building spread, MIXI added controls around it:

- **Security and legal reviews** are part of releasing anything new.
- **Every month, departments report** to an AI Promotion Committee on return and on how long an idea takes to reach the market.
- **Teams that show results get higher usage limits.** A separate budget is set aside for ideas whose value is still uncertain.
- **Each department has AI ambassadors** who help colleagues share what they learn.

There is a good small idea here as well. An AI assistant helps staff organise the details of a new proposal before they ask the legal team to review it. Business teams and lawyers tend to stress different things, so questions come up earlier.

Readers may remember a similar structure at [PerfectTed, the matcha company with AI office hours](/blog/perfectted-head-of-ai-champions/). That was also an OpenAI customer story. Two stories chosen by the same seller are not independent proof, but the habits are cheap enough to try.

## Why the order matters

Turn the sequence around and you can see the risk. Give a team a building tool before there are rules, and somebody will connect it to a customer list in the first week. They will mean well. Nobody will have told them where the line is.

Start with rules and no tool, and the opposite happens. People read a policy about something they have never used, and it means nothing to them.

MIXI introduced the rules and the everyday tool together. People learned where the limits were while the stakes were low.

## How to copy the sequence

These steps are our version for a team without engineers.

1. **Write one page of rules.** Say what must never be pasted in, which tool and which account to use, and whom to ask. Our post on [who can read what your team pasted](/blog/who-can-read-what-your-team-pasted/) covers the account question.
2. **Use one general tool for everyday work.** Give it months, not weeks. Wait until people can tell you what it is bad at.
3. **Let one person build one small thing.** Choose something used only inside the team, with no customer data in it.
4. **Agree on the review before the second thing is built.** Decide who looks at security, who looks at legal questions, and what happens to the tool when its builder leaves.
5. **Share what was built, including what failed.** Half an hour a month is enough.

## An example

Picture a training company with 25 staff. The office administrator spends every Friday matching attendance sheets to invoices.

The company has had one page of AI rules and a shared assistant since last spring. She knows that participants' names are not to be pasted in, because that is rule two. She asks whether she can build a small checker that works with booking numbers only.

Her manager says yes, and asks three questions. Who else will use it? How will you know if it is wrong? Who can fix it if you are on holiday?

The third question has no answer yet. So she writes half a page on how the checker works and shows a colleague. For the first month she runs it next to the old method. It catches two mistakes that the manual check had missed, and it makes one of its own.

She could not have been trusted with this in the first week. After nine months of ordinary use, it is a sensible next step.

## The point for a manager

Murase says: "Someone who's never written a line of code can take an idea they care about and build it themselves." He may be right, and it will happen in your company whether or not you plan for it.

So look at where you are in the sequence. If you have no page of rules, that is this month's job. If you have the rules and the habit, choose the person who will build the first small thing.

## Sources

- [OpenAI, "How teams across MIXI build software with Codex", 14 December 2026](https://openai.com/business/customer-stories/mixi-codex/). A customer story published by the company that sells the tools. All figures are MIXI's or OpenAI's. No trial result or cost is given.
