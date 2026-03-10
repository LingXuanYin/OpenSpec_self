## MODIFIED Requirements

### Requirement: Shared command body content
The body content of commands SHALL be shared by default across tools while allowing explicit tool-specific instruction transforms when a tool's workflow behavior needs to diverge.

#### Scenario: Same instructions for tools without overrides
- **WHEN** generating the `explore` command for two tools that do not define a tool-specific transform
- **THEN** both SHALL use the same `body` content
- **AND** only the frontmatter and file path SHALL differ

#### Scenario: Codex-specific workflow transform
- **WHEN** generating a Codex workflow command whose instructions require Codex-first team-aware behavior
- **THEN** the system MAY transform the shared workflow body for Codex
- **AND** the transformed body SHALL preserve the original workflow intent while adding the Codex-specific coordination rules

#### Scenario: Explicit transform lookup
- **WHEN** a tool-specific workflow body diverges from the shared default
- **THEN** the system SHALL choose that divergence through explicit tool lookup rather than by inferring behavior from file paths or text pattern matching
