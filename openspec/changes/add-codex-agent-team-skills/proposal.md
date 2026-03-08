## Why

OpenSpec currently installs generic workflows for many tools, but it does not provide a Codex-first, situation-aware agent-team skill architecture that is explicitly grounded in a formal mental model and decision model. We need a static, skill-driven multi-agent framework (not runtime orchestration code) that reliably guides LLM behavior and can be validated for adherence.

## What Changes

- Add a Codex-targeted agent-team skill architecture that encodes the required mental-model flow from `Multi-Agent Mental Models.pdf` into reusable OpenSpec skills.
- Introduce explicit decision gates in skills: situation classification, risk/severity gating, uncertainty handling, strategy selection, and adaptive reassessment.
- Define Shared Mental Model (SMM) and BDI state requirements as mandatory skill contracts for main-agent/sub-agent collaboration.
- Add skill-level verification requirements and tests focused on:
  - skills logic correctness
  - LLM instruction adherence/compliance
  - end-to-end workflow compliance for skill-driven multi-agent execution
- Add documentation policy for tool capability validation: Context7 discovery plus freshness checks, with fallback to latest official docs links when stale.
- Scope this change to `OpenSpec_self` and prioritize static skill/template artifacts over runtime code behavior.

## Capabilities

### New Capabilities
- `agent-team-skill-orchestration`: Codex-first, static skill architecture for multi-agent teamwork using Cynefin, BDI, SMM, OODA, and MAPE-K decision loops.
- `skill-adherence-validation`: testable verification framework for skill logic and LLM compliance (unit-style and end-to-end workflow checks).

### Modified Capabilities
- `docs-agent-instructions`: add official-tool capability/freshness validation process and research traceability expectations.
- `opsx-verify-skill`: extend verification intent to include skills-logic and instruction-following compliance checks for agent-team workflows.

## Impact

- `openspec/changes/add-codex-agent-team-skills/` artifacts (proposal/design/specs/tasks) define the change contract.
- `schemas/spec-driven/templates/workflows/` and related workflow skill templates may be updated to encode the new agent-team mental/decision model constraints.
- Skill generation outputs under tool skill directories (especially Codex) will be updated via templates, not ad-hoc runtime behavior.
- Documentation and verification flows will be updated to ensure stale documentation sources are rejected and replaced with current official references.
- Tests will emphasize skill contract compliance and LLM adherence rather than implementation-only correctness.