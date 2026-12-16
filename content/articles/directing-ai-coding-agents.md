title: Shipping a multi-tenant SaaS by directing AI coding agents
description: Monzer Tarig Abdalla on delivering Fleet Track, a fleet-tracking SaaS, by directing AI coding agents and deploying with Docker Compose.
date: 2026-12-16
---
Fleet Track is a multi-tenant fleet-tracking SaaS built for commercial client deployment. I delivered it by directing AI coding agents rather than writing every line myself, and deployed it with Docker Compose. Here is what that way of working looks like in practice.

## Start with one metric
Before any code, I defined the single value metric the client cares about: **detention and idle time per stop**. Every feature had to help measure or reduce it. AI agents are fast, and without a clear target they will happily build things nobody needs.

## The developer becomes the director
Directing agents is closer to leading a team than to typing code. The work shifts to:

- **Writing clear specifications**: what the feature does, for whom, and how we'll know it works.
- **Owning the architecture**: tenancy, data model and boundaries. Agents follow structure well; they don't invent good structure on their own.
- **Reviewing everything**: reading diffs, running the app, testing edge cases.

## Multi-tenant from day one
Each client company sees only its own vehicles and data. Designing tenancy in from the start is much easier than adding it later, and it is one of the decisions I would never leave to an agent.

## Deployment is part of the product
Docker Compose packages the whole system, so it runs the same way on a laptop and on a server. This experience is one reason I'm building DALAMA, an AI-first deployment platform: if agents make building ten times faster, deployment has to keep up.

## What I'd tell other leaders
AI coding agents don't remove the need for engineering judgment. They raise its value. The people who will ship the most are those who can define the problem, own the architecture, and review work quickly and honestly.
