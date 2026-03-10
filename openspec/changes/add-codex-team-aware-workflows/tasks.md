## 1. Codex Team-Aware Generation Plumbing

- [ ] 1.1 Add a Codex-specific workflow instruction transform path that can inject the shared team-aware prelude without cloning the workflow templates.
- [ ] 1.2 Update command generation contracts so Codex prompt bodies can diverge intentionally from the shared default through explicit tool lookup.
- [ ] 1.3 Wire `openspec init` and `openspec update` to apply the Codex team-aware transforms consistently for generated skills and prompts.

## 2. Workflow Team-Aware Instruction Updates

- [ ] 2.1 Add the shared team-aware prelude covering situation assessment, mode selection, shared mental model, escalation, compact recovery, and resource hygiene.
- [ ] 2.2 Update every generated workflow to support `single`, `delegate`, and `parallel`, with `explore`, `propose`, `continue`, `apply`, `verify`, `ff`, and `bulk-archive` defaulting to `parallel`, and `new`, `archive`, `sync`, and `onboard` defaulting to `single`.
- [ ] 2.3 Enforce the single-writer rule for artifact-producing workflows and encode aggressive parallel `apply` fallback behavior when ownership boundaries are unsafe.

## 3. Tests and Validation

- [ ] 3.1 Add unit-level coverage for Codex-specific skill and prompt generation, including the team-aware prelude, default mode matrix, and compact recovery guidance.
- [ ] 3.2 Add init/update tests covering Codex generation and refresh behavior so existing installations receive the new team-aware instructions safely.
- [ ] 3.3 Add end-to-end or integration coverage that validates the generated Codex artifacts remain parseable, marker-safe, and cross-platform aware.

## 4. Verification and Cleanup

- [ ] 4.1 Run the targeted test suites for generation, init, update, and any new end-to-end coverage added by this change.
- [ ] 4.2 Run the broader validation pass needed to confirm the change is ready for review, including OpenSpec artifact validation if applicable.
- [ ] 4.3 Review generated artifacts, remove temporary debugging or throwaway resources, and update the change artifacts if implementation decisions moved from the current documented plan.
