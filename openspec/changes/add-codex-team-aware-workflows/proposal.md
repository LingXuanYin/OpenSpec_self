## Why

OpenSpec's generated workflows are currently written as single-agent scripts, which leaves Codex's native delegation and multi-agent capabilities unused. We want Codex-targeted workflow skills and prompts to become team-aware so they can choose between single, delegated, and parallel execution while preserving deterministic artifact ownership and compact-safe recovery.

## What Changes

- Add a Codex-first team-aware workflow layer for generated OpenSpec workflows so every workflow can operate in `single`, `delegate`, or `parallel` mode.
- Make `explore`, `propose`, and `continue` default to `parallel`, and make `apply` default to aggressive parallel execution with explicit ownership boundaries and fallback rules.
- Introduce a shared team-aware prelude for workflow instructions covering situation assessment, mode selection, shared mental model setup, escalation rules, compact recovery, and resource hygiene.
- Enforce a single-writer rule for artifact-producing workflows so parallel execution means parallel analysis with serial artifact authoring.
- Persist current-stage planning state in generated workflow guidance so agents must write decisions into change artifacts before coding and must restore context from artifacts after compact or interruption.
- Update initialization and refresh flows so Codex installations receive the new workflow behavior consistently.
- Update generated Codex command/prompt content and documentation to reflect Codex-specific multi-agent behavior instead of assuming all tools share identical workflow bodies.

## Capabilities

### New Capabilities
- `team-aware-workflows`: Defines the workflow-level execution modes, defaults, single-writer guarantees, compact recovery protocol, and team coordination rules for generated OpenSpec workflows.

### Modified Capabilities
- `cli-init`: Generated Codex workflow skills and prompts need to include the new team-aware workflow instructions during initialization.
- `cli-update`: Refreshing an existing Codex installation needs to preserve and update the new team-aware workflow instructions.
- `command-generation`: Codex workflow prompts need Codex-specific team-aware bodies instead of assuming one shared command body across every tool.

## Impact

- `src/core/templates/workflows/*.ts` - add team-aware workflow guidance, mode defaults, and compact recovery rules.
- `src/core/shared/skill-generation.ts` - support Codex-targeted instruction transforms without cloning the workflow templates.
- `src/core/init.ts` and `src/core/update.ts` - ensure generated Codex skills/prompts receive the new workflow behavior during init/update.
- `src/core/command-generation/*` - allow Codex-specific prompt body generation where team-aware behavior diverges from the tool-agnostic default.
- `docs/supported-tools.md`, `docs/commands.md`, and related guidance - explain Codex-first team-aware workflow behavior and current scope.
- `test/core/init.test.ts`, `test/core/update.test.ts`, and workflow/template tests - cover Codex generation, mode defaults, and compact recovery guidance.
