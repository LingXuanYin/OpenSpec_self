## 1. Tool Capability Baseline and Freshness Traceability

- [x] 1.1 Add a documented capability matrix for agent-team native support with source links and timestamps (Codex-first scope)
- [x] 1.2 Implement freshness validation notes in change artifacts so stale evidence (>7 days) is explicitly marked unconfirmed
- [x] 1.3 Add fallback-link behavior in docs/workflows to require latest official links when stale sources are detected

## 2. Codex Agent-Team Skill Architecture

- [x] 2.1 Update Codex-oriented skill templates to encode the seven-stage decision model (Situation, Severity, VoI, Strategy, SMM, BDI, MAPE-K)
- [x] 2.2 Add mandatory sub-agent contract sections (SMM access, BDI state, escalation triggers, reporting cadence)
- [x] 2.3 Add compaction-recovery instructions requiring restoration from change documents before continuing execution
- [x] 2.4 Ensure generated workflows enforce static skill-first constraints (no behavior-only runtime path)

## 3. Agent Instruction Documentation Updates

- [x] 3.1 Update agent instruction documentation to include a formal freshness-validation workflow for external capability claims
- [x] 3.2 Add copy-ready checklists for Cynefin/SMM/BDI/OODA/MAPE-K requirements in multi-agent instructions
- [x] 3.3 Add explicit guidance for preserving and restoring critical state after context compaction

## 4. Verify Workflow Enhancements for Compliance

- [x] 4.1 Extend verify workflow guidance to include `Skill Contract` and `LLM Adherence` dimensions
- [x] 4.2 Add actionable failure reporting for missing required clauses (escalation, BDI, strategy mapping, reassessment triggers)
- [x] 4.3 Add compliance-mode end-to-end validation guidance for generated skill artifacts

## 5. Tests: Skills Logic and LLM Adherence

- [x] 5.1 Add unit tests for required instruction markers and contract structure in generated skills
- [x] 5.2 Add end-to-end fixture tests validating generated Codex skill artifacts against compliance rubric
- [x] 5.3 Add deterministic adherence assertions based on semantic markers (avoid brittle full-string matching)
- [x] 5.4 Run targeted tests for changed modules and fix failures
- [x] 5.5 Run full test suite and ensure no regressions

## 6. Cross-Platform and Final Validation

- [x] 6.1 Validate path handling in tests/fixtures remains cross-platform (`path.join`/`path.resolve` only)
- [x] 6.2 Run Windows-oriented verification for changed tests (locally or CI-equivalent check)
- [x] 6.3 Verify change artifacts and generated outputs are consistent with proposal/spec/design constraints
- [x] 6.4 Prepare final verification summary for archive readiness
