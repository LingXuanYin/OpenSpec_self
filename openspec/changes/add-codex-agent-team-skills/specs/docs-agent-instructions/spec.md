## ADDED Requirements

### Requirement: Tool Capability Freshness Guidance
Agent instruction docs SHALL define a freshness-validation workflow for external tool capability claims.

#### Scenario: Validating native multi-agent support claims
- **WHEN** instructions tell agents to confirm native multi-agent support for external tools
- **THEN** guidance SHALL require recording source update timestamps
- **AND** guidance SHALL require rejecting stale evidence older than 7 days and replacing it with latest official links

### Requirement: Mental-Model Contract Guidance
Agent instruction docs SHALL explicitly require multi-agent instruction contracts to include Cynefin, SMM, BDI, OODA cadence, and MAPE-K reassessment triggers.

#### Scenario: Writing multi-agent instruction sections
- **WHEN** agents author or update multi-agent skill instructions
- **THEN** docs SHALL provide a checklist covering all mandatory mental-model components
- **AND** docs SHALL instruct agents to fail verification if any mandatory component is missing

### Requirement: Compaction Recovery Guidance
Agent instruction docs SHALL require preserving execution-critical state in change artifacts for recovery after context compaction.

#### Scenario: Recovering after compacted context
- **WHEN** a workflow resumes after compaction
- **THEN** instructions SHALL direct agents to restore strategy, uncertainties, and blocked intentions from change documents
- **AND** instructions SHALL prohibit continuing execution without that restoration step