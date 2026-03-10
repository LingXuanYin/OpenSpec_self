## Context

OpenSpec currently generates workflow skills and prompts as linear, single-agent instructions. That fits the lowest common denominator across tools, but it under-specifies how Codex should use its native delegation and multi-agent capabilities, and it leaves no durable protocol for recovering after compact or interruption.

This change needs a Codex-first design that:
- makes every workflow capable of `single`, `delegate`, and `parallel` execution,
- defaults `explore`, `propose`, `continue`, and `apply` toward parallel execution,
- preserves deterministic artifact ownership with a single-writer rule,
- records current-stage state in artifacts before implementation work starts,
- restores context from artifacts after compact instead of relying on chat history.

The existing codebase already has one useful seam: skill generation can transform workflow instructions during init/update. That allows Codex-targeted behavior without cloning every workflow template into a second static template set.

## Goals / Non-Goals

**Goals:**
- Add a shared team-aware prelude that can be injected into generated Codex workflow instructions.
- Ensure every workflow explicitly supports `single`, `delegate`, and `parallel` modes.
- Define workflow-specific default modes, with `explore`, `propose`, and `continue` defaulting to `parallel`, and `apply` using aggressive parallel execution by default.
- Enforce a single-writer rule for artifact-producing workflows so parallel work converges through one lead agent.
- Require generated workflow guidance to persist planning state into change artifacts before coding and to restore context from those artifacts after compact.
- Keep the first implementation Codex-specific while leaving a clean extension point for future CLI tools.

**Non-Goals:**
- Building a runtime orchestration engine inside the OpenSpec CLI.
- Replacing the existing workflow set with a new family of role-specific skills.
- Guaranteeing identical team-aware behavior across every supported tool in this change.
- Allowing multiple agents to write the same final artifact concurrently.

## Decisions

### Decision: Use a shared team-aware workflow prelude

All generated Codex workflows will start with the same execution protocol before entering workflow-specific steps. The prelude will require:
- situation assessment,
- mode selection (`single`, `delegate`, `parallel`),
- shared mental model definition,
- escalation triggers,
- resource hygiene,
- compact recovery expectations.

This keeps the coordination contract uniform across workflows instead of re-inventing team behavior in each template.

Alternative considered:
- Embed custom coordination prose independently in each workflow template.
  Rejected because it would drift quickly and make future tool support harder.

### Decision: Keep workflow bodies, inject Codex-specific coordination

The first implementation will preserve the current workflow templates as the canonical source of workflow steps, then layer Codex-specific team-aware guidance on top during generation.

This design keeps OpenSpec's behavior stable for other tools while allowing Codex-first experimentation without duplicating the full workflow template set.

Alternative considered:
- Fork every workflow template into a dedicated Codex version.
  Rejected because it would create parallel template trees that are expensive to maintain.

### Decision: All workflows support all modes, but defaults remain workflow-specific

Every generated Codex workflow will declare support for `single`, `delegate`, and `parallel`, but defaults will be explicit:
- `explore`: `parallel`
- `propose`: `parallel`
- `continue`: `parallel`
- `apply`: `parallel` with aggressive partitioning
- `verify`: `parallel`
- `archive`: `single`
- `sync`: `single`
- `ff`: `parallel`
- `bulk-archive`: `parallel`
- `new`: `single`
- `onboard`: `single`

This matches the user's target behavior without pretending all workflows benefit equally from parallelism.

Alternative considered:
- Give all workflows the same default mode.
  Rejected because initialization, archival, and onboarding are not naturally parallel-first tasks.

### Decision: Enforce single-writer ownership for artifact-producing workflows

Parallel execution for `propose`, `continue`, `ff`, `sync`, `archive`, and any artifact-writing phase of `apply` will mean parallel analysis with serial artifact authoring. One lead agent owns the final artifact write, while delegated or parallel agents can only analyze, critique, outline, or prepare bounded inputs.

This is the key constraint that prevents multi-agent behavior from corrupting change artifacts or making compact recovery ambiguous.

Alternative considered:
- Allow sub-agents to write separate sections of the same artifact and merge later.
  Rejected because it raises merge ambiguity, weakens accountability, and conflicts with the explicit recovery requirements.

### Decision: Make compact recovery a first-class workflow requirement

Generated Codex instructions will require agents to:
- write current-stage decisions, assumptions, blockers, and next steps into change artifacts before transitioning into implementation,
- restore context from proposal/design/specs/tasks after compact or interruption,
- avoid relying on hidden chat state for continuation.

This turns artifacts into the operational memory of the workflow instead of treating them as static planning paperwork.

Alternative considered:
- Mention compact recovery only in documentation.
  Rejected because the recovery contract needs to be present inside the generated workflow instructions that Codex actually follows.

### Decision: Relax the fully shared command-body assumption

OpenSpec's current command-generation spec assumes command bodies are identical across tools. Codex-specific team-aware prompts break that assumption, so command generation must support tool-specific body transforms while preserving shared structure where possible.

Alternative considered:
- Apply the same team-aware body to every supported tool immediately.
  Rejected because the design target for this change is Codex-first, and forcing every tool onto the same behavior would increase scope significantly.

## Risks / Trade-offs

- **Codex-first behavior drift from other tools** → Keep the initial divergence explicit in specs and generation hooks so future tools can adopt the same prelude intentionally rather than accidentally.
- **Parallel workflows becoming vague or overly permissive** → Define explicit defaults, fallback rules, and single-writer ownership in generated instructions.
- **Compact recovery prose becoming stale** → Require tasks and design guidance to capture current state and next steps, not just initial intent.
- **Aggressive parallel `apply` causing conflicting edits** → Require bounded ownership and downgrade to `delegate` or `single` when partitioning is unsafe.
- **Command-generation complexity increasing** → Limit the first implementation to body transforms rather than redesigning the entire adapter model.

## Migration Plan

1. Add spec coverage for the new `team-aware-workflows` capability and for the affected existing capabilities (`cli-init`, `cli-update`, `command-generation`).
2. Update workflow template generation so Codex can receive the shared team-aware prelude and workflow-specific defaults.
3. Update init/update flows so generated Codex skills and prompts are refreshed consistently.
4. Add or adjust tests for generated instruction content, init/update behavior, and Codex-specific prompt generation.
5. Regenerate affected artifacts and confirm the resulting instructions preserve compact recovery and single-writer rules.

## Open Questions

- Should `verify` default to `parallel` from the first Codex implementation, or should it remain conservative until the first test pass proves the prelude shape?
- How much of the Codex-specific team-aware prelude should also be reflected in generated command prompts versus skills, given the user's preference that skills remain the primary control plane?

## Implementation Notes

### 2026-03-10 Apply Kickoff

Current implementation entry point and recovery anchor for this change:

- Work starts from the existing generation seams in `src/core/shared/skill-generation.ts`, `src/core/init.ts`, and `src/core/update.ts`.
- Codex-specific behavior should be introduced as static generation transforms, not as a runtime orchestration engine.
- Workflow templates under `src/core/templates/workflows/` remain the canonical shared bodies; Codex behavior should be layered through shared transform helpers rather than by cloning template trees.
- Command generation must keep shared defaults while allowing explicit per-tool body transforms so Codex prompt content can diverge intentionally.
- The first validation pass should target generation, init, update, adapter, and command parseability coverage before broader repository validation.
- During implementation, compact recovery should rely on this change's proposal, design, specs, and tasks artifacts rather than chat history.

Initial file targets:

- `src/core/shared/skill-generation.ts`
- `src/core/init.ts`
- `src/core/update.ts`
- `src/core/command-generation/`
- `src/core/templates/workflows/`
- `test/core/shared/skill-generation.test.ts`
- `test/core/init.test.ts`
- `test/core/update.test.ts`
- `test/core/command-generation/adapters.test.ts`
- `test/cli-e2e/`

### 2026-03-10 Implementation Results

Implemented outcome:

- Added an explicit Codex workflow transform layer in shared generation so Codex skills and prompt bodies receive the same team-aware prelude without cloning workflow templates.
- Kept the shared workflow templates as the source of truth and routed divergence through explicit `toolId` lookup during generation.
- Preserved existing OpenCode slash-command normalization in the same transform path.
- Wired `openspec init` and `openspec update` so Codex skills and prompts refresh consistently from the shared transform layer.

Validation summary:

- Targeted suites passed: `test/core/shared/skill-generation.test.ts`, `test/core/init.test.ts`, `test/core/update.test.ts`, and `test/cli-e2e/basic.test.ts`.
- Full Vitest suite passed locally.
- `openspec validate add-codex-team-aware-workflows --json` passed.
- `openspec validate --all --json` reported two unrelated pre-existing invalid changes in the repository: `add-artifact-regeneration-support` and `schema-alias-support`.
