# Clean-Room Plan: Autobuild Console

## Public Evidence Reviewed

- YC company profile: `https://www.ycombinator.com/companies/approxima`
- Public website listed by the tracker: `https://approxima.ai`
- Public concept: software agents can scope routine software work, code, validate fixes end-to-end in sandbox environments, and move changes toward production with human oversight.

## Copyability Assessment

The public concept is copyable as a pure software demonstration because it can be represented with a local browser app, synthetic tasks, deterministic workflow logic, mocked integrations, and clean-room disclaimers. This implementation does not claim to reproduce any proprietary agent system, internal sandbox infrastructure, production integration, private workflow, UI, brand, asset, or customer result.

## Clean-Room Scope

- Build an original TypeScript web app named Autobuild Console.
- Include onboarding, workspace setup, project setup, core workflow screens, role-aware task/status management, mocked integrations, seed data, tests, and documentation.
- Use synthetic software projects, synthetic tickets, synthetic checks, synthetic sandbox evidence, and in-memory UI state only.
- Demonstrate the routine maintenance loop from intake to scoped packet, coding, sandbox validation, human review, and merge.

## Non-Goals And Safety Boundaries

- No real third-party service calls.
- No credentials, API keys, scraping, access-control bypass, GitHub Project synchronization, production CI, or sandbox vendor usage.
- No copied branding, logos, marketing copy, product UI, private source, or private data.
- No claims of autonomous production readiness or real deployment capability.
- No regulated-domain decision support.

## Implementation Plan

1. Create a Vite React TypeScript app.
2. Add deterministic workflow utilities for roles, statuses, checks, readiness, transitions, and agent plans.
3. Add synthetic seed data for workspaces, projects, tasks, checks, and integrations.
4. Build responsive onboarding, setup, kanban workflow, task detail, and integration sections.
5. Add tests for readiness scoring, role visibility, transitions, review gates, and plan generation.
6. Document usage and clean-room boundaries in `README.md`.

## Expected Deliverable

A runnable local web app in `/home/palmermichaels/workspace/approxima-public`:

```bash
npm install
npm run build
npm test
npm run dev
```
