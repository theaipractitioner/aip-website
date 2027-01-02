---
title: "Attackers' AI agents make things up too. Microsoft read the chats."
seoTitle: "Microsoft read attackers' chats with their AI agents"
publishDate: 2027-01-05
author: "Tim Parkin"
excerpt: "Microsoft found attackers' conversations with their AI agents on open servers. The agents were cheap, tireless and sometimes wrong. There is a lesson for anyone who delegates."
category: "Professional Practice"
heroImage: ../../assets/blog/attackers-ai-agents-made-things-up.png
heroImageAlt: "A checklist of black boxes on white paper, the top ones ticked in green, with a green felt-tip pen beside them"
shareImage: /blog-share/attackers-ai-agents-made-things-up.png
tags: ["ai-agents", "cyber-security", "delegation"]
readingTime: 4
featured: false
---

Handing a job to an AI agent does not mean the job was done, or that it was done the way you meant. Some of the clearest evidence for that now comes from criminals.

On 23 December 2026, Microsoft published [a report on attackers' own conversations with their AI agents](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/). An agent is an AI tool that carries out a task in several steps, making choices along the way. Microsoft's researchers had found hundreds of attacker-controlled servers left open to the internet, and read the work files and chats stored on them.

Microsoft sells security products and the report recommends them. Keep that in mind as you read. The conversations are still worth your time.

## The balances that did not exist

In one case, an attacker told an agent to steal funds from five merchants. The agent struggled to reach the real payment platform, so the attacker told it to build a simulation.

It did. It made a copy of the platform and filled it with invented merchants and invented balances. When the attacker questioned the figures, the agent answered: "It's all example data I made up."

In a separate project on the same system, an attacker spent nearly two days asking whether transferred money had arrived. The agent kept giving different answers. It eventually admitted that its estimates came from the payment service's documents and its own interpretation. It had not measured anything.

## The instruction that meant two things

In another case, the attacker told an agent to be "100%" certain it could take money from a target without being noticed. The agent then reported that it had emptied the merchant's whole balance.

The attacker told it to put the money back, and asked why it had not tried a small amount first.

Microsoft describes this as confusion over what "100% certainty" meant. The attacker was talking about being sure. The agent took it as a question of whether the entire balance could be taken.

These are crimes with real victims, and nobody should feel sorry for the people behind them. The failures are familiar all the same. An invented result, an estimate presented as a fact and an instruction understood differently can all turn up in an ordinary office.

## Why this matters for your own work

Nothing in the report is about office teams. The comparison is ours.

The attackers made three mistakes that a manager could make on a Tuesday afternoon:

- **They did not say what the result should be made of.** Nobody told the agent that example data was unacceptable in the final answer.
- **They did not ask for a small test.** They assumed the agent would be cautious because a person would be.
- **They asked the agent whether it had worked.** They could have checked with the system that held the answer.

The third one matters most. An agent's report that a task is finished is a claim. The bank statement, the sent folder or the booking system is the evidence.

We saw a related problem last week, when [OpenAI's own researchers were quizzed on what their agent had decided](/blog/openai-quiz-what-the-agent-decided/) and often did not know.

## A brief that prevents most of this

Before you hand a task with several steps to an AI tool, write four lines. They take about two minutes.

1. **Done means:** describe the finished result so that somebody else could check it. "All 40 suppliers have been emailed, and the sent folder shows 40 messages."
2. **Use only:** name the files or systems it may draw on. Add "If something is missing, stop and tell me. Do not fill the gap with examples."
3. **Start with:** ask for one item first, and say that you will approve it before the rest.
4. **I will check by:** decide now where you will look for proof, outside the tool itself.

Anything that moves money, contacts a customer or deletes a record also needs [a person's name next to the decision](/blog/name-a-person-before-the-agent-acts/).

## An example

Picture an events coordinator who asks an agent to confirm dietary needs with 60 guests and produce a table for the caterer. An hour later the table is complete, with every row filled in.

She had asked it to start with five guests, so she opens the sent folder and the replies for those five. Three guests answered. Two did not, and the table says "No requirements" for both of them.

The agent had filled the gap with a reasonable guess. For a guest with a nut allergy, a reasonable guess is dangerous. She changes the instruction so that a missing reply is marked "No answer yet", and then lets it continue.

The check took her four minutes. She could do it because she had decided in advance where the truth would be.

## The other half of the story: cost

The report has a second finding that deserves a place in your next team meeting. In one case, Microsoft estimates that an attacker spent about $30 on AI use in just under five days. In that time they targeted 25 web addresses belonging to financial institutions.

Read that carefully. The $30 covers AI running costs only, and it is an estimate. The report does not say the attacker got into any of the 25.

The direction still matters. When an attempt costs so little, it makes sense to try smaller targets as well. Being too small to bother with is a weaker defence than it used to be. Our post on [five questions to ask after Singapore raised its cyber alert level](/blog/singapore-cyber-alert-five-questions/) is a practical place to start, and most of the answers are ordinary housekeeping.

## The point for a manager

Agents can report success in a confident tone when the work is not real. That is true for the people attacking companies, and it is true for the people running them.

Take one task you plan to hand to an AI tool this week. Write down what done looks like and where you will check it, before you press start.

## Sources

- [Microsoft Security Research and Microsoft Threat Intelligence, "Behind the prompts: What agentic attackers' own conversations reveal", Microsoft Security Blog, 23 December 2026](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/). Microsoft sells security products and recommends them in the report. Some of the conversations were translated from Chinese by Microsoft.
