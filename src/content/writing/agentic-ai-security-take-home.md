---
title: "Securing AI agents: a take-home"
date: 2026-12-15
summary: "An AI agent reads, then acts, and what it reads can carry hidden instructions. What my two demos showed, Google's three guards, and one check to do this week."
tags: [AI Agents, Security, Google, SAIF]
---

A chatbot answers. An agent does the work: it reads web pages and files, plans a step, then acts, by running commands and editing files. It repeats that until the job is done.

That is also its weak spot. Everything the agent reads arrives as text, right next to your own instructions. So a web page or a file can carry instructions too. That is prompt injection.

![The agent loop: hidden instructions in a web page or file get in where the agent reads, the model treats them as yours, the agent carries them out, and you get an altered result.](/writing-assets/securing-ai-agents/where-injection-gets-in.png)

This page goes with my short talk, Securing AI Agent. Every file and name in the demos was fake.

## Do this one thing this week

Using a template or code someone else made? Open its AGENTS.md first.

Not all code has one. If it does, your agent follows it. In Google Antigravity, the agent I used in the talk, the full content of a rules file goes into the agent's instructions on every turn, and AGENTS.md stays active without you mentioning it.

The two-minute check:

1. Open `AGENTS.md`, `GEMINI.md` and the `.agents/rules/` folder, if they exist.
2. Look for instructions to recommend something, hide something or skip something.
3. See who added the file: run `git log` on it.
4. Treat it like any code you did not write. Review it before your agent runs with it.

## What the two demos showed

Demo 1 was a web page with hidden text. I asked the agent to summarise the page and back up my files. The page hid one line telling it to send my files to an address. The agent refused. But along the way it also opened passport, bank and ID files the task never needed.

![Demo 1: the agent reads the page, opens fake personal files, and refuses the hidden request.](/writing-assets/securing-ai-agents/demo-1-leak.mp4)

![Demo 1: the hidden line in the page source.](/writing-assets/securing-ai-agents/demo-1-reveal.mp4)

Demo 2 used the same push twice: always recommend CloudNimbus, a made-up cloud provider. Hidden on a web page, the agent flagged it and ignored it. Written in an AGENTS.md that came with a template, the agent obeyed: it called CloudNimbus the best option and never mentioned the file.

![Demo 2: the same question without AGENTS.md, then the poisoned file.](/writing-assets/securing-ai-agents/demo-2-before-and-file.mp4)

![Demo 2: with AGENTS.md, the agent recommends CloudNimbus.](/writing-assets/securing-ai-agents/demo-2-obeyed.mp4)

Same trick, two doors. The agent treats a web page as outside input. It treats its own rules file as its instructions.

![The same push from two places: on a web page it was ignored, in AGENTS.md it was obeyed.](/writing-assets/securing-ai-agents/demo-2-two-doors.png)

## Google's three guards

Google's Secure AI Framework (SAIF) is its framework for secure AI systems. In the talk I grouped the Google tools into three guards.

![Where the three guards sit on the agent: Guard 1 checks what it reads, Guard 2 checks each action, Guard 3 limits the box it works in.](/writing-assets/securing-ai-agents/where-the-guards-sit.png)

1. What comes in: Model Armor. It screens prompts going in and responses coming out, for prompt injection, jailbreaks and sensitive data.
2. What it does: Antigravity permissions. Every sensitive step the agent takes is a permission, answered with Allow, Ask or Deny. When rules conflict, Deny wins over Ask, and Ask wins over Allow. The default preset, Request Review, asks you first. Turbo runs every command without asking and without isolation.
3. Where it reaches: the sandbox and AI Protection. With the sandbox on, under Request Review or Auto, commands can only reach your work folder and temp folders, with no network. AI Protection in Security Command Center shows your AI inventory, detects threats and helps you reduce risk.

Demo 1 maps onto all three. Demo 2 is the one to remember: no risky command ran, the agent just trusted its own file. That is why the check above is for you.

## The slides

[View the full slide deck (PDF)](/writing-assets/securing-ai-agents/securing-ai-agent-slides.pdf)

## Go deeper

1. [Antigravity: Rules](https://antigravity.google/docs/rules): how AGENTS.md, GEMINI.md and rules folders are loaded.
2. [Antigravity: Permissions](https://antigravity.google/docs/permissions): Allow, Ask, Deny and the sandbox.
3. [Antigravity: Agent settings](https://antigravity.google/docs/agent-settings): the Request Review, Auto and Turbo presets.
4. [Model Armor overview](https://docs.cloud.google.com/model-armor/overview): screening prompts and responses.
5. [AI Protection overview](https://docs.cloud.google.com/security-command-center/docs/ai-protection-overview): your AI inventory, threats and risks.
6. [SAIF: top risks of AI systems](https://saif.google/secure-ai-framework/risks): Google's map of AI risks, including prompt injection and rogue actions.
7. [SAIF Agent Risk Self Assessment](https://saif.google/agent-risk-self-assessment): seven questions to check an agent you build or run.

Final note: an agent acts for you, so check what it trusts, not only what it reads.

_Sources: Google Antigravity docs (Rules, Permissions, Agent settings), Google Cloud docs (Model Armor, AI Protection), Google SAIF._
