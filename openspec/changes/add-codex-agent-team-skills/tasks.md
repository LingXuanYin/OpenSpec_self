## 1. Tool Capability Baseline and Freshness Traceability

- [ ] 1.1 Add a documented capability matrix for agent-team native support with source links and timestamps (Codex-first scope)
- [ ] 1.2 Implement freshness validation notes in change artifacts so stale evidence (>7 days) is explicitly marked unconfirmed
- [ ] 1.3 Add fallback-link behavior in docs/workflows to require latest official links when stale sources are detected

## 2. Codex Agent-Team Skill Architecture

- [ ] 2.1 Update Codex-oriented skill templates to encode the seven-stage decision model (Situation, Severity, VoI, Strategy, SMM, BDI, MAPE-K)
- [ ] 2.2 Add mandatory sub-agent contract sections (SMM access, BDI state, escalation triggers, reporting cadence)
- [ ] 2.3 Add compaction-recovery instructions requiring restoration from change documents before continuing execution
- [ ] 2.4 Ensure generated workflows enforce static skill-first constraints (no behavior-only runtime path)

## 3. Agent Instruction Documentation Updates

- [ ] 3.1 Update agent instruction documentation to include a formal freshness-validation workflow for external capability claims
- [ ] 3.2 Add copy-ready checklists for Cynefin/SMM/BDI/OODA/MAPE-K requirements in multi-agent instructions
- [ ] 3.3 Add explicit guidance for preserving and restoring critical state after context compaction

## 4. Verify Workflow Enhancements for Compliance

- [ ] 4.1 Extend verify workflow guidance to include `Skill Contract` and `LLM Adherence` dimensions
- [ ] 4.2 Add actionable failure reporting for missing required clauses (escalation, BDI, strategy mapping, reassessment triggers)
- [ ] 4.3 Add compliance-mode end-to-end validation guidance for generated skill artifacts

## 5. Tests: Skills Logic and LLM Adherence

- [ ] 5.1 Add unit tests for required instruction markers and contract structure in generated skills
- [ ] 5.2 Add end-to-end fixture tests validating generated Codex skill artifacts against compliance rubric
- [ ] 5.3 Add deterministic adherence assertions based on semantic markers (avoid brittle full-string matching)
- [ ] 5.4 Run targeted tests for changed modules and fix failures
- [ ] 5.5 Run full test suite and ensure no regressions

## 6. Cross-Platform and Final Validation

- [ ] 6.1 Validate path handling in tests/fixtures remains cross-platform (`path.join`/`path.resolve` only)
- [ ] 6.2 Run Windows-oriented verification for changed tests (locally or CI-equivalent check)
- [ ] 6.3 Verify change artifacts and generated outputs are consistent with proposal/spec/design constraints
- [ ] 6.4 Prepare final verification summary for archive readiness