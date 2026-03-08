## ADDED Requirements

### Requirement: Codex-First Agent-Team Targeting
The system SHALL treat Codex as the primary target for agent-team skill generation in this change and SHALL not mark a tool as currently supported without fresh official evidence.

#### Scenario: Fresh official evidence exists for Codex
- **WHEN** tool capability validation runs for this change
- **THEN** Codex SHALL be marked as currently supported for native multi-agent workflows
- **AND** the result SHALL include official documentation links and timestamps used for freshness validation

#### Scenario: Evidence is stale for a tool
- **WHEN** a candidate tool's official multi-agent documentation is older than 7 days
- **THEN** that tool SHALL be marked as unconfirmed for current support status
- **AND** the workflow SHALL require a fallback search for the latest official documentation link before any support claim is made

### Requirement: Seven-Stage Decision Model in Skills
Generated agent-team skills SHALL encode the seven-stage model: Situation Assessment, Severity/Progress Gating, Information-Seeking, Strategy Selection, Shared Mental Model (SMM), BDI Reasoning, and MAPE-K Monitoring.

#### Scenario: Main-agent instruction generation
- **WHEN** the Codex-oriented main-agent skill template is generated
- **THEN** instructions SHALL include explicit entry criteria and outputs for each of the seven stages
- **AND** each stage SHALL define escalation or reassessment triggers

### Requirement: Mandatory Sub-Agent Contract
Generated sub-agent instructions SHALL require explicit SMM access, BDI state maintenance, strategy alignment, reporting cadence, and escalation triggers.

#### Scenario: Sub-agent creation template rendering
- **WHEN** a sub-agent instruction template is produced
- **THEN** it SHALL include required fields for beliefs, desires, intentions, and current strategy protocol
- **AND** it SHALL define immediate escalation conditions for belief conflict, blocked intention, repeated failure, and critical discovery

### Requirement: Static Skill-First Enforcement
The system SHALL enforce agent-team behavior via static skills/templates and SHALL avoid introducing runtime-only orchestration behavior that is not represented in generated skills.

#### Scenario: Change introduces orchestration behavior
- **WHEN** a contribution adds agent-team logic for this change
- **THEN** corresponding skill/template artifacts SHALL be updated to express the same behavior contract
- **AND** implementation-only behavior without skill-level representation SHALL fail verification

### Requirement: Context Compaction Recovery
Agent-team skills SHALL require writing critical decision state to durable change artifacts so execution can recover after context compaction.

#### Scenario: Compaction occurs during execution
- **WHEN** conversation state is compacted or summarized
- **THEN** the workflow SHALL recover state from change documents before continuing execution
- **AND** recovered state SHALL include current strategy, active uncertainties, blocked intentions, and latest escalation decisions