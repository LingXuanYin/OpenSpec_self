# team-aware-workflows Specification

## Purpose
TBD - created by archiving change add-codex-team-aware-workflows. Update Purpose after archive.
## Requirements
### Requirement: Workflow mode support
Generated Codex workflow instructions SHALL support `single`, `delegate`, and `parallel` execution modes for every workflow and SHALL require the lead agent to choose a mode before major work begins.

#### Scenario: Selecting a mode before execution
- **WHEN** Codex starts any generated OpenSpec workflow
- **THEN** the workflow instructions SHALL require an explicit choice of `single`, `delegate`, or `parallel`
- **AND** the choice SHALL be based on task scope, uncertainty, reversibility, and coordination cost
- **AND** the workflow SHALL allow the lead agent to downgrade or escalate the mode later if conditions change

### Requirement: Workflow-specific default modes
Generated Codex workflow instructions SHALL define workflow-specific default modes instead of using one default for every workflow.

#### Scenario: Parallel defaults for exploration and planning workflows
- **WHEN** generating Codex instructions for `explore`, `propose`, `continue`, `apply`, `verify`, `ff`, or `bulk-archive`
- **THEN** the default execution mode SHALL be `parallel`

#### Scenario: Single defaults for low-partition workflows
- **WHEN** generating Codex instructions for `new`, `archive`, `sync`, or `onboard`
- **THEN** the default execution mode SHALL be `single`

### Requirement: Single-writer artifact ownership
Artifact-producing workflows SHALL preserve a single-writer contract even when work starts in `parallel` mode.

#### Scenario: Parallel proposal synthesis
- **WHEN** `propose`, `continue`, `ff`, `sync`, `archive`, or an artifact-writing phase of `apply` runs in `parallel`
- **THEN** sub-agents MAY analyze, critique, outline, or prepare bounded inputs
- **AND** exactly one lead agent SHALL own the final artifact write
- **AND** the generated instructions SHALL forbid concurrent final writes to the same artifact

### Requirement: Compact recovery from change artifacts
Generated Codex workflow instructions SHALL treat change artifacts as the durable source of workflow state across compact or interruption.

#### Scenario: Restoring after compact
- **WHEN** a Codex session is compacted or interrupted during a workflow
- **THEN** the generated instructions SHALL require the lead agent to reload the relevant change artifacts before continuing
- **AND** the agent SHALL restore decisions, assumptions, blockers, and next steps from those artifacts instead of relying on hidden chat state

#### Scenario: Persisting current-stage state before implementation
- **WHEN** a workflow is about to transition from planning into implementation
- **THEN** the generated instructions SHALL require current-stage context to be written into the change artifacts first
- **AND** that persisted context SHALL include at least the active mode, current assumptions, blockers, and the next intended step

### Requirement: Aggressive parallel apply with safe fallback
The `apply` workflow SHALL prefer parallel execution when work can be partitioned safely and SHALL fall back when ownership is ambiguous.

#### Scenario: Partitionable implementation work
- **WHEN** generated Codex instructions evaluate an `apply` task set whose work can be split into bounded scopes
- **THEN** the default mode SHALL remain `parallel`
- **AND** the instructions SHALL require explicit ownership boundaries for delegated work

#### Scenario: Unsafe parallel partition
- **WHEN** an `apply` task cannot be partitioned without overlapping ownership or conflicting edits
- **THEN** the generated instructions SHALL require the lead agent to downgrade the workflow to `delegate` or `single`

### Requirement: Resource hygiene for delegated work
Generated Codex workflow instructions SHALL require delegated work to be bounded and cleaned up when no longer needed.

#### Scenario: Finishing parallel analysis
- **WHEN** delegated or parallel sub-work completes
- **THEN** the lead agent SHALL integrate the result, release or stop unused workstreams, and continue with only the resources still needed
- **AND** the generated instructions SHALL require blockers or incomplete handoffs to be recorded before shutting down those workstreams

