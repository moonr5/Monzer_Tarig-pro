title: Enterprise AI doesn't fail in the model. It fails in delivery.
description: What Monzer Tarig Abdalla has learned leading an AI-powered ERP platform from requirements to working system.
date: 2026-12-16
---
Every few weeks someone shows me an impressive AI demo. An agent reads an invoice, fills in a purchase order and drafts an email to the supplier. It works on the first try, in front of the room. Then the question comes: when can we have this running across the company?

That question is where most enterprise AI projects quietly die. Not because the model is weak, but because nobody owned the path from demo to a system that real people rely on every day.

I lead delivery of JasaAI, a multi-tenant ERP and AI automation platform built for Indonesian companies. Here is what that work has taught me.

## 1. The AI is the smallest part of the system
An agent that approves a payroll run is only useful if the payroll data is right, the tax rules are current, the permissions are correct and someone can audit what happened. In an ERP, the AI sits on top of accounting, HR, inventory and statutory reporting. If those foundations are fragile, the agent just makes mistakes faster.

So we invest first in the boring parts: clean data models, a workflow engine and clear interfaces. On JasaAI that meant building an *AI agent control API*: a defined way for agents to read, propose and act inside the ERP, with the same rules a human user follows.

## 2. Re-architect before you scale
JasaAI started life as an ERP for construction companies. To serve other industries we had a choice: keep adding special cases, or step back and re-architect. We chose to turn it into an industry-agnostic platform with a general workflow automation engine. It slowed us down for a while. It is also the only reason we can now take on clients outside a single vertical.

## 3. Leaders must stay inside the build
My rule is simple: when delivery is at risk, I step in personally instead of handing the problem off. A delivery lead who only reads status reports finds out about problems weeks late. A lead who understands the architecture can see the risk in a pull request or a data model before it reaches the client.

## 4. Phase the rollout, and plan remediation up front
We never switch everything on at once. Each phase has a scope, an owner, a way to measure success and a remediation plan if it goes wrong. Executives get clear minutes: what was decided, who owns it, what happens next. That discipline matters more than any model choice.

## The takeaway
If your company is planning an AI rollout, ask fewer questions about which model to use and more about who owns delivery, what the agents are allowed to touch, and how you will phase and audit the change. That is where enterprise AI succeeds or fails.
