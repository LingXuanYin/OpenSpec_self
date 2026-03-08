## ADDED Requirements

### Requirement: Verification Scope Includes Skill Logic and LLM Adherence
Verification workflows SHALL evaluate generated skill logic and instruction-following compliance, not only code implementation correctness.

#### Scenario: Verify request for an agent-team change
- **WHEN** verification is executed for this change
- **THEN** the report SHALL include explicit sections for skill-logic checks and LLM adherence checks
- **AND** missing compliance evidence in either section SHALL be reported as a verification failure

### Requirement: Unit Compliance Checks for Skill Contracts
The test suite SHALL include unit-style checks that validate required instruction contracts in generated skills.

#### Scenario: Required contract markers are present
- **WHEN** unit compliance tests run
- **THEN** tests SHALL assert presence of required markers for Cynefin classification, SMM fields, BDI loop, escalation triggers, and MAPE-K reassessment triggers
- **AND** tests SHALL fail if any required marker is absent or malformed

### Requirement: End-to-End Skill Compliance Tests
The test suite SHALL include end-to-end fixture tests that generate skills and verify final artifact compliance against required multi-agent contracts.

#### Scenario: Fixture-based skill generation
- **WHEN** end-to-end tests generate Codex-oriented skills from templates
- **THEN** tests SHALL validate generated files include required main-agent and sub-agent contracts
- **AND** tests SHALL produce actionable failure output indicating which contract clause is missing

### Requirement: Deterministic Compliance Rubric
Verification SHALL use a deterministic rubric for adherence scoring based on required sections and semantics instead of fragile full-string matching.

#### Scenario: Minor wording variation with intact semantics
- **WHEN** generated instructions use equivalent wording for a required clause
- **THEN** rubric evaluation SHALL pass if required semantic intent and section markers are preserved
- **AND** verification SHALL not fail solely because of non-essential wording differences