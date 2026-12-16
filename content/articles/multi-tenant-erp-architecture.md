title: From a single-industry ERP to a multi-tenant platform
description: Monzer Tarig Abdalla on re-architecting a construction-specific ERP into a modular, multi-tenant, industry-agnostic platform.
date: 2026-12-16
---
Many business software products start by serving one industry well. JasaAI started as an ERP for construction companies. To grow, it had to serve other industries, and that meant a decision every growing software company eventually faces: keep adding special cases, or re-architect.

## Signs it's time to re-architect
- Every new client needs custom code.
- Industry-specific terms are hard-coded in the core.
- Fixing one client's workflow risks breaking another's.

## What we changed
**Modular design.** Accounting, HR, payroll, inventory and other areas became modules that each company switches on as needed.

**Multi-tenancy.** Many companies run on one platform with their data kept separate. Improvements, such as updates to Indonesian tax rules, reach every tenant at once.

**A workflow automation engine.** Instead of hard-coding processes, companies configure their own approval and operational flows.

**An AI agent control API.** Agents can work inside the platform safely, with defined permissions and audit trails.

## The trade-off
Re-architecting slowed feature delivery for a while. It's tempting to keep shipping features on the old structure. But every special case adds weight, and eventually the product can't move. Paying the cost early is what made it possible to take on clients beyond a single vertical.

## Advice for founders and delivery leads
Re-architect when the pain is clear, not when it's fashionable. Keep the system running while you change it, phase the migration, and have a remediation plan for each step. Treat it as a delivery program with owners and milestones, not a side project for engineers.
