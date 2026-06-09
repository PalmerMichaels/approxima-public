# Autobuild Console

Autobuild Console is an original clean-room public web app demonstrating a self-building software workflow with synthetic data only. It shows onboarding, workspace setup, project setup, role-aware task routing, mocked integrations, sandbox validation, human review, and gated merge status management.

This repository is not affiliated with Approxima, YC, or any third-party service. It does not copy proprietary source, private data, logos, visual assets, product UI, marketing pages, or non-public integrations.

## What It Demonstrates

- Onboarding for mocked work sources, merge guardrails, agent work packets, and sandbox validation.
- Workspace setup for team size, release window, compliance mode, and guardrails.
- Project setup that creates a synthetic repository workstream and an intake task.
- Core workflow screens for intake, scoping, coding, validation, review, and merge.
- Role-aware task visibility and actions for Engineering Manager, Repo Maintainer, Code Reviewer, and Sandbox Operator.
- Mock source control, issue tracker, CI runner, sandbox, and ChatOps integrations.
- Synthetic seed projects, tasks, checks, evidence, and agent plans.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local Vite URL, usually `http://localhost:5173`.

## Build And Test

```bash
npm run build
npm test
```

The tests cover deterministic readiness scoring, role-based task visibility, status transitions, review gating, and project-specific agent plan generation.

## Clean-Room Notes

- Public source reviewed: YC company profile for Approxima.
- Public concept implemented: routine software work can be scoped, coded, validated end-to-end in sandboxes, reviewed, and merged.
- All data in `src/lib/workflow.ts` is synthetic and invented for this demo.
- All integrations are mocked in memory and displayed in the browser only.
- No real AI provider, source control provider, issue tracker, CI service, sandbox vendor, chat system, or deployment target is called.
- No credentials, API keys, web scraping, access-control bypass, or private customer data are used.

## Non-Regulated Disclaimer

Autobuild Console is a local software demonstration. It is not production automation and must not be used for regulated, safety-critical, legal, medical, financial, employment, identity, security, or compliance decisions.
