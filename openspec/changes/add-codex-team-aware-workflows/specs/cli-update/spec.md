## ADDED Requirements

### Requirement: Codex team-aware workflow refresh during update
`openspec update` SHALL refresh existing Codex workflow skills and prompts with Codex-first team-aware behavior.

#### Scenario: Refreshing Codex team-aware workflow skills
- **WHEN** a project already has Codex OpenSpec skills configured
- **AND** a user runs `openspec update`
- **THEN** each refreshed Codex workflow skill SHALL preserve support for `single`, `delegate`, and `parallel` execution
- **AND** the refreshed instructions SHALL preserve the workflow-specific default modes
- **AND** artifact-producing workflows SHALL continue to include the single-writer rule
- **AND** the refreshed instructions SHALL continue to include compact recovery guidance based on change artifacts

#### Scenario: Refreshing Codex team-aware prompts
- **WHEN** a user's Codex prompt files already exist in the configured Codex prompt directory
- **AND** `openspec update` refreshes those files
- **THEN** the refreshed prompt bodies SHALL preserve the Codex-specific team-aware workflow behavior
- **AND** unmanaged content outside the OpenSpec-managed block SHALL remain untouched
