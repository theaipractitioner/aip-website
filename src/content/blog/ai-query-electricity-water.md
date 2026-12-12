---
title: "What one AI question costs in electricity and water, by OpenAI's own count"
seoTitle: "AI electricity and water per query: OpenAI's own figures"
publishDate: 2026-12-16
author: "Tim Parkin"
excerpt: "OpenAI has published per-query electricity and water figures for ChatGPT. Here is what they say, what they leave out, and how to answer a colleague who asks."
category: "AI Basics"
heroImage: ../../assets/blog/ai-query-electricity-water.png
heroImageAlt: "A glass of water on a wooden coaster at the edge of a white desk, lit by soft daylight."
shareImage: /blog-share/ai-query-electricity-water.png
tags: ["energy-use", "water-use", "reading-vendor-figures"]
readingTime: 5
featured: true
---

Sooner or later someone on your team will ask how much energy and water AI uses. OpenAI has now published its own figures for a single question to ChatGPT. They give you a straight answer to start from, as long as you say whose figures they are and what they leave out.

OpenAI [published the estimate](https://openai.com/index/how-much-water-and-electricity-does-ai-use) on 9 December 2026.

## Read the source first

OpenAI is measuring its own product. It has an obvious interest in the result looking modest. That does not make the numbers false, but every figure below should carry its name.

The scope is narrow, and OpenAI says so. The estimate covers ChatGPT and Codex questions in July 2026, from the records of the data centres that served them. In OpenAI's words, "Our data covers just over a quarter of our inference capacity." Inference means answering questions, as opposed to training the model in the first place.

## What was reported

For electricity, the median question used 0.33 watt-hours. The average was 2.9 watt-hours, and the 90th percentile was 2.7 watt-hours.

The average sits above the 90th percentile because a small share of very long jobs use far more power than everything else. So the typical question is small, and a few heavy jobs pull the average up.

For water used on site to cool the data centre, the median was 0.002 millilitres per question and the average 0.97 millilitres. Water used to generate the electricity was higher: a median of 0.91 millilitres and an average of 11 millilitres, for US sites only.

Emissions, also for US sites only, were a median of 0.15 grams of carbon dioxide equivalent and an average of 1.5 grams.

## What the figures leave out

The estimate excludes training the models, traffic from other companies building on OpenAI's systems, building the data centres and making the chips.

OpenAI does give one figure for training. For one recent large model, it says pretraining works out to about 2.43 watt-hours per question so far. That is close to the average for answering a question, which means the full cost of a question is meaningfully higher than the answering figure alone.

It also says nothing about where the water is taken from. OpenAI puts it plainly: "It measures queries, not communities." A small amount of water drawn from an area already short of it can matter more than the per-question figure suggests.

## How to answer a colleague who asks

You do not need to be an expert. A fair answer has three parts.

1. **The figure, with its owner.** "OpenAI says a typical ChatGPT question uses about a third of a watt-hour of electricity, by its own measurement."
2. **What it leaves out.** "That is for answering questions only. Training the model and building the data centres come on top, and OpenAI's figures cover about a quarter of its capacity."
3. **What it means for us.** Most office use is short questions. Long jobs, large documents and repeated regeneration cost more. That is a reason to use the tool well, not only a reason to avoid it.

Simple arithmetic helps. At the median, a hundred questions would use about 33 watt-hours. At the average, the same hundred would use about 290. The gap between those two is the gap between short questions and heavy jobs.

## Why the average and the median both matter

This is a useful example of [how to read a company's own figures](/blog/as-watson-same-workforce/). A headline that quotes only the median sounds small. One that quotes only the average sounds bigger. Both are true, and they describe different things.

When a supplier or a colleague quotes one number, ask which one it is, and what share of the work it covers. Those two questions will serve you for any [claim a vendor makes about its own product](/blog/ai-case-study-three-questions/).

## Habits that use less

If your team wants to reduce its footprint, the useful changes are about how the tool is used, not whether.

- Ask one clear question with the context it needs, rather than a vague one followed by five corrections.
- Paste the paragraph that matters, not the whole report, when a paragraph will do.
- Do not regenerate an answer repeatedly hoping for a better one. Say what was wrong with the first.
- Save prompts that work, so nobody has to rediscover them by trial and error.

These habits also tend to give better answers and save time. That makes them easier to adopt than a rule framed only around cost.

None of this replaces a decision your organisation may need to make about suppliers. If environmental reporting matters to you, ask each supplier what it publishes, what it covers and whether anyone outside the company has checked it.

## An example

Picture the operations lead at a charity introducing an AI assistant to a team of twelve. In the first meeting, a project officer asks about the environmental cost.

The lead does not dismiss the question or overstate the answer. She shares OpenAI's figures, says whose they are, and notes what they exclude. Then she suggests two habits: ask one clear question instead of regenerating the answer five times, and do not paste in whole documents when a paragraph will do.

The project officer is not fully reassured, and says so. That is fine. The team now has an honest answer and a shared way of working, which is better than an argument nobody can settle.

## The point for a manager

Questions about energy and water are reasonable, and some of your team will care a great deal. Answer them with the best figures available, say who produced them, and be clear about what they do not cover.

A published estimate from the supplier is a start. It is not an independent audit, and it should not be presented as one.

## Sources

- [OpenAI, "How much water and electricity does AI use?", 9 December 2026](https://openai.com/index/how-much-water-and-electricity-does-ai-use). OpenAI's own estimate for ChatGPT and Codex questions in July 2026, covering just over a quarter of its inference capacity. Water for electricity and emissions are for US sites only.
