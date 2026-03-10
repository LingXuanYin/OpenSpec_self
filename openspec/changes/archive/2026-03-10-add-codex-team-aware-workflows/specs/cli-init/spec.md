## ADDED Requirements

### Requirement: Codex team-aware workflow generation during init
`openspec init` SHALL generate Codex workflow skills and prompts with Codex-first team-aware behavior when Codex is selected.

#### Scenario: Generating Codex team-aware workflow skills
- **WHEN** a user selects `codex` during `openspec init`
- **THEN** every generated Codex workflow skill SHALL include guidance for `single`, `delegate`, and `parallel` execution
- **AND** `explore`, `propose`, and `continue` SHALL default to `parallel`
- **AND** `apply` SHALL default to aggressive parallel execution with explicit ownership and fallback guidance
- **AND** artifact-producing workflows SHALL include the single-writer rule
- **AND** all generated Codex workflows SHALL include compact recovery guidance that restores state from change artifacts

#### Scenario: Generating Codex team-aware prompts
- **WHEN** `openspec init` generates Codex prompt files
- **THEN** the generated Codex prompt bodies SHALL reflect the same workflow-level team-aware behavior as the generated Codex skills
- **AND** the prompt content SHALL preserve Codex-specific path and marker semantics
