## ADDED Requirements

### Requirement: Skill-Contract Verification Dimension
`/opsx:verify` SHALL include a dedicated skill-contract verification dimension for agent-team changes.

#### Scenario: Verify report includes skill-contract dimension
- **WHEN** `/opsx:verify` evaluates a change containing skill-based agent-team requirements
- **THEN** the report SHALL include `Skill Contract` as a top-level dimension alongside completeness/correctness/coherence
- **AND** the dimension SHALL evaluate required instruction contracts from delta specs

### Requirement: LLM Adherence Verification Dimension
`/opsx:verify` SHALL evaluate whether generated skills enforce required LLM adherence clauses.

#### Scenario: Adherence clause missing
- **WHEN** a required adherence clause (for example escalation trigger or BDI maintenance rule) is missing from generated skill content
- **THEN** `/opsx:verify` SHALL report a CRITICAL issue
- **AND** the report SHALL identify the missing clause and target file

### Requirement: Compliance-Oriented End-to-End Validation
`/opsx:verify` SHALL support fixture-based end-to-end validation of generated skill artifacts for compliance checks.

#### Scenario: End-to-end compliance run
- **WHEN** `/opsx:verify` is run in compliance mode for a skill-centric change
- **THEN** it SHALL validate generated skill artifacts against required contract markers
- **AND** it SHALL return actionable recommendations for any failed marker