## Context

This change defines a Codex-first agent-team architecture for OpenSpec as static skills/templates, guided by `Multi-Agent Mental Models.pdf` and constrained to `OpenSpec_self`.

Research inputs for native agent-team support were gathered with Context7, then freshness-validated against official docs. Freshness rule: if source update is older than 7 days, treat it as stale and do not use it as current confirmation.

Freshness checks completed on 2026-03-09:
- Codex docs:
  - `https://developers.openai.com/codex/multi-agent` (`Last-Modified: 2026-03-08`)
  - `https://developers.openai.com/codex/concepts/multi-agents` (`Last-Modified: 2026-03-08`)
  - Status: fresh, accepted
- Gemini CLI docs:
  - `https://geminicli.com/docs/core/subagents/` (`Last-Modified: 2026-03-08`)
  - Status: fresh, accepted as ecosystem reference
- Claude Code docs:
  - `https://code.claude.com/docs/en/sub-agents` (`lastModified in page payload: 2026-02-28`)
  - `https://code.claude.com/docs/en/agent-teams` (`lastModified in page payload: 2026-02-26`)
  - Status: stale by current rule, excluded from current confirmation set

`Multi-Agent Mental Models.pdf` (Version 1.0, dated 2026-03-08) provides the target framework:
- Cynefin-based situation assessment and strategy selection
- Severity/risk gating and Value-of-Information probing
- Shared Mental Model (SMM) as coordination substrate
- Explicit BDI state for every agent
- OODA execution cadence with MAPE-K monitoring and adaptive reassessment

## Goals / Non-Goals

**Goals:**
- Encode a static, skill-level multi-agent architecture for Codex that operationalizes Cynefin + BDI + SMM + OODA + MAPE-K.
- Ensure main-agent/sub-agent instructions are explicit, auditable, and testable for compliance.
- Make testing validate skills logic and LLM adherence (not just runtime implementation correctness).
- Persist phase-critical information in change documents before implementation work.

**Non-Goals:**
- Building a dynamic runtime orchestrator service.
- Adding new non-Codex primary targets in this change.
- Rewriting core OpenSpec execution engine beyond what is required to template/generate static skills.
- Treating stale documentation as current truth.

## Decisions

### 1. Codex-first confirmation scope
- We will treat Codex as the target platform for this change.
- We will record other tool signals, but only fresh official docs can qualify a tool as currently supported.

Rationale:
- User explicitly set Codex as the initial target.
- Codex official docs are fresh and explicit about multi-agent capabilities.

Alternatives considered:
- Multi-tool simultaneous rollout: rejected for this phase because stale source handling creates ambiguous acceptance criteria.

### 2. Mental-model-to-skill mapping
We will map PDF guidance into seven skill layers:
1. Situation Assessment (Cynefin classification + confidence)
2. Severity & Progress Gating (impact x likelihood + action gate)
3. Information-Seeking Control (VoI-driven probes)
4. Decision Strategy Selection (domain-to-protocol mapping)
5. Shared Mental Model Definition (task/team/artifact model)
6. BDI Compliance Loop (belief/desire/intention maintenance + escalation)
7. Monitoring & Adaptation (MAPE-K + reassessment triggers)

Rationale:
- This mirrors the PDF execution sequence and provides a strict, testable contract for sub-agents.

Alternatives considered:
- Single monolithic ¡°agent team skill¡±: rejected because it weakens auditability and test granularity.

### 3. Static-skill implementation boundary
- All behavior changes must land in OpenSpec skills/templates/docs/specs.
- Any CLI/template code edits are allowed only to generate/enforce these static skill contracts.

Rationale:
- Matches user constraint that skills are the real runtime contract for agent behavior.

Alternatives considered:
- Runtime-only logic changes without skill updates: rejected as non-compliant with user requirement.

### 4. Compliance-first testing strategy
Test strategy will be split into:
- Unit-style checks: skill template structure, required sections, required escalation triggers, decision-gate completeness.
- End-to-end checks: generated skill artifacts in a fixture project and validation of expected instruction surfaces.
- Adherence checks: deterministic rubric-based assertions that prompts include mandatory mental/decision model constraints.

Rationale:
- User clarified tests should validate skills logic and LLM adherence, not only code mechanics.

Alternatives considered:
- Code-only unit tests: rejected as insufficient.

### 5. Pre-coding documentation checkpoints
Before major implementation stages, we will update change docs and commit each document independently (`proposal`, `design`, `tasks`).

Rationale:
- Preserves recoverable context for compaction and aligns with user process constraints.

Alternatives considered:
- Single squashed doc commit: rejected due traceability loss.

## Risks / Trade-offs

- [Risk] Doc-freshness threshold may exclude otherwise valid tools (e.g., older but still accurate docs) -> Mitigation: keep excluded tools as ¡°unconfirmed due freshness,¡± with links for later re-validation.
- [Risk] Skill contracts become verbose and increase maintenance burden -> Mitigation: enforce shared templates and constants, avoid duplicated text blocks.
- [Risk] Compliance tests may become brittle to wording changes -> Mitigation: assert required semantic markers/sections, not exact long strings.
- [Risk] Cross-platform path issues in fixture tests -> Mitigation: use `path.join`/`path.resolve` consistently in tests and fixtures.

## Migration Plan

1. Complete this change's contract artifacts (`proposal`, `design`, `specs`, `tasks`) with Codex-first scope.
2. Add/modify relevant capability specs to define normative requirements.
3. Implement skill/template updates and supporting generation hooks (if needed).
4. Add unit + e2e + adherence checks for skill contracts.
5. Run targeted and full test suites; confirm green before merge.
6. Document tool-support freshness results and unresolved items for next iteration.

## Open Questions

- Should stale-but-official tool docs be represented as ¡°supported with stale evidence¡± or strictly excluded from support status until refreshed?
- Do we need a dedicated `opsx` verification mode for adherence scoring output, or is extending current verify skill sufficient?