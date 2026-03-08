import { describe, expect, it } from 'vitest';

import {
  getApplyChangeSkillTemplate,
  getExploreSkillTemplate,
  getOpsxApplyCommandTemplate,
  getOpsxProposeCommandTemplate,
  getOpsxProposeSkillTemplate,
  getOpsxVerifyCommandTemplate,
  getVerifyChangeSkillTemplate,
} from '../../../src/core/templates/skill-templates.js';

describe('agent-team skill contracts', () => {
  it('enforces codex shared-context contract in apply templates', () => {
    const applySkill = getApplyChangeSkillTemplate().instructions;
    const applyCommand = getOpsxApplyCommandTemplate().content;

    for (const text of [applySkill, applyCommand]) {
      expect(text).toContain('Codex shared-context protocol');
      expect(text).toContain('agent-team/shared-context.md');
      expect(text).toContain('agent-team/decision-log.md');
      expect(text).toContain('agent-team/handoff-log.md');
      expect(text).toContain('Value-of-Information (VoI) plan');
      expect(text).toContain('Beliefs, Desires, Intentions');
      expect(text).toContain('OODA cadence');
      expect(text).toContain('MAPE-K reassessment triggers');
      expect(text).toContain('If context compaction occurs');
    }
  });

  it('includes codex-first freshness workflow in explore template', () => {
    const explore = getExploreSkillTemplate().instructions;

    expect(explore).toContain('Tool capability freshness protocol (Codex-first)');
    expect(explore).toContain('Context7');
    expect(explore).toContain('older than 7 days');
    expect(explore).toContain('prioritize Codex as the confirmed target');
  });

  it('requires codex shared-context planning in propose templates', () => {
    const proposeSkill = getOpsxProposeSkillTemplate().instructions;
    const proposeCommand = getOpsxProposeCommandTemplate().content;

    for (const text of [proposeSkill, proposeCommand]) {
      expect(text).toContain('multi-agent execution on Codex');
      expect(text).toContain('Persist SMM/BDI state in change artifacts');
      expect(text).toContain('Include compaction-recovery steps');
    }
  });

  it('adds skill-contract and llm-adherence verification dimensions', () => {
    const verifySkill = getVerifyChangeSkillTemplate().instructions;
    const verifyCommand = getOpsxVerifyCommandTemplate().content;

    for (const text of [verifySkill, verifyCommand]) {
      expect(text).toContain('Create a report structure with five dimensions');
      expect(text).toContain('Skill Contract');
      expect(text).toContain('LLM Adherence');
      expect(text).toContain('Value-of-Information (VoI) probing clauses and thresholds');
      expect(text).toContain('OODA cadence clauses');
      expect(text).toContain('MAPE-K reassessment triggers');
      expect(text).toContain('Compliance-mode end-to-end validation');
      expect(text).toContain('Skipped (no evidence)');
      expect(text).toContain('Codex shared-context contract');
    }
  });
});
