/**
 * Skill Generation Utilities
 *
 * Shared utilities for generating skill and command files.
 */

import {
  getExploreSkillTemplate,
  getNewChangeSkillTemplate,
  getContinueChangeSkillTemplate,
  getApplyChangeSkillTemplate,
  getFfChangeSkillTemplate,
  getSyncSpecsSkillTemplate,
  getArchiveChangeSkillTemplate,
  getBulkArchiveChangeSkillTemplate,
  getVerifyChangeSkillTemplate,
  getOnboardSkillTemplate,
  getOpsxProposeSkillTemplate,
  getOpsxExploreCommandTemplate,
  getOpsxNewCommandTemplate,
  getOpsxContinueCommandTemplate,
  getOpsxApplyCommandTemplate,
  getOpsxFfCommandTemplate,
  getOpsxSyncCommandTemplate,
  getOpsxArchiveCommandTemplate,
  getOpsxBulkArchiveCommandTemplate,
  getOpsxVerifyCommandTemplate,
  getOpsxOnboardCommandTemplate,
  getOpsxProposeCommandTemplate,
  type SkillTemplate,
} from '../templates/skill-templates.js';
import type { CommandContent } from '../command-generation/index.js';
import { transformToHyphenCommands } from '../../utils/command-references.js';

/**
 * Skill template with directory name and workflow ID mapping.
 */
export interface SkillTemplateEntry {
  template: SkillTemplate;
  dirName: string;
  workflowId: string;
}

/**
 * Command template with ID mapping.
 */
export interface CommandTemplateEntry {
  template: ReturnType<typeof getOpsxExploreCommandTemplate>;
  id: string;
}

type WorkflowMode = 'single' | 'delegate' | 'parallel';

const PARALLEL_DEFAULT_WORKFLOWS = new Set([
  'explore',
  'propose',
  'continue',
  'apply',
  'verify',
  'ff',
  'bulk-archive',
]);

const ARTIFACT_WRITER_WORKFLOWS = new Set([
  'propose',
  'continue',
  'ff',
  'sync',
  'archive',
]);

function getDefaultMode(workflowId: string): WorkflowMode {
  return PARALLEL_DEFAULT_WORKFLOWS.has(workflowId) ? 'parallel' : 'single';
}

function buildCodexTeamAwarePrelude(workflowId: string): string {
  const defaultMode = getDefaultMode(workflowId);
  const sections = [
    '## Codex Team Protocol',
    '',
    'Use Codex as an agent team when it improves throughput, but keep one lead agent accountable for the final result.',
    '',
    '### Mode Selection',
    '- Supported modes: `single`, `delegate`, `parallel`',
    `- Default mode for this workflow: \`${defaultMode}\``,
    '- Before major work, assess task scope, uncertainty, reversibility, coordination cost, and whether the work can be partitioned safely.',
    '- Announce the selected mode early, and downgrade or escalate later if the safety or cost model changes.',
    '',
    '### Shared Mental Model',
    '- Align on the objective, stop condition, relevant artifacts or files, and any ownership boundaries before parallel work begins.',
    '- Give each delegated workstream a bounded scope and clear handoff back to the lead agent.',
    '',
    '### Escalation',
    '- Escalate when requirements are ambiguous, risk is high, or safe ownership boundaries cannot be established.',
    '- If the work is straightforward and no important decision is blocked, continue directly within the chosen mode.',
    '',
    '### Compact Recovery',
    '- If the session is compacted or interrupted, reload the relevant change artifacts before continuing.',
    '- Restore decisions, assumptions, blockers, and next steps from those artifacts instead of relying on hidden chat state.',
    '- Before moving from planning into implementation, write the active mode, current assumptions, blockers, and next intended step into the change artifacts.',
    '',
    '### Resource Hygiene',
    '- Keep delegated work bounded, integrate results promptly, and close or release unused workstreams once they are no longer needed.',
    '- Record blockers or incomplete handoffs before shutting down a delegated workstream.',
  ];

  if (ARTIFACT_WRITER_WORKFLOWS.has(workflowId)) {
    sections.push(
      '',
      '### Single-Writer Rule',
      '- This workflow is artifact-producing: sub-agents may analyze, critique, outline, or prepare bounded inputs, but exactly one lead agent owns each final artifact write.',
      '- Never allow concurrent final writes to the same artifact.',
      '- Prefer parallel analysis with serial final artifact authoring.'
    );
  }

  if (workflowId === 'apply') {
    sections.push(
      '',
      '### Apply Mode Guidance',
      '- Default to `parallel` when tasks can be partitioned into bounded ownership areas.',
      '- Require explicit ownership boundaries for each delegated implementation slice.',
      '- If edits would overlap or ownership is unsafe, downgrade the workflow to `delegate` or `single` before making changes.',
      '- Final change-artifact updates and task-file checkbox writes remain lead-owned even when implementation work is parallelized.'
    );
  }

  return sections.join('\n');
}

function applyToolWorkflowTransform(
  toolId: string | undefined,
  workflowId: string,
  instructions: string
): string {
  if (toolId === 'codex') {
    return `${buildCodexTeamAwarePrelude(workflowId)}\n\n${instructions}`;
  }

  return instructions;
}

/**
 * Applies explicit tool-specific workflow transforms while preserving the shared
 * workflow templates as the source of truth.
 */
export function transformWorkflowInstructions(
  toolId: string | undefined,
  workflowId: string,
  instructions: string
): string {
  const transformed = applyToolWorkflowTransform(toolId, workflowId, instructions);

  if (toolId === 'opencode') {
    return transformToHyphenCommands(transformed);
  }

  return transformed;
}

/**
 * Gets skill templates with their directory names, optionally filtered by workflow IDs.
 *
 * @param workflowFilter - If provided, only return templates whose workflowId is in this array
 */
export function getSkillTemplates(workflowFilter?: readonly string[]): SkillTemplateEntry[] {
  const all: SkillTemplateEntry[] = [
    { template: getExploreSkillTemplate(), dirName: 'openspec-explore', workflowId: 'explore' },
    { template: getNewChangeSkillTemplate(), dirName: 'openspec-new-change', workflowId: 'new' },
    { template: getContinueChangeSkillTemplate(), dirName: 'openspec-continue-change', workflowId: 'continue' },
    { template: getApplyChangeSkillTemplate(), dirName: 'openspec-apply-change', workflowId: 'apply' },
    { template: getFfChangeSkillTemplate(), dirName: 'openspec-ff-change', workflowId: 'ff' },
    { template: getSyncSpecsSkillTemplate(), dirName: 'openspec-sync-specs', workflowId: 'sync' },
    { template: getArchiveChangeSkillTemplate(), dirName: 'openspec-archive-change', workflowId: 'archive' },
    { template: getBulkArchiveChangeSkillTemplate(), dirName: 'openspec-bulk-archive-change', workflowId: 'bulk-archive' },
    { template: getVerifyChangeSkillTemplate(), dirName: 'openspec-verify-change', workflowId: 'verify' },
    { template: getOnboardSkillTemplate(), dirName: 'openspec-onboard', workflowId: 'onboard' },
    { template: getOpsxProposeSkillTemplate(), dirName: 'openspec-propose', workflowId: 'propose' },
  ];

  if (!workflowFilter) return all;

  const filterSet = new Set(workflowFilter);
  return all.filter(entry => filterSet.has(entry.workflowId));
}

/**
 * Gets command templates with their IDs, optionally filtered by workflow IDs.
 *
 * @param workflowFilter - If provided, only return templates whose id is in this array
 */
export function getCommandTemplates(workflowFilter?: readonly string[]): CommandTemplateEntry[] {
  const all: CommandTemplateEntry[] = [
    { template: getOpsxExploreCommandTemplate(), id: 'explore' },
    { template: getOpsxNewCommandTemplate(), id: 'new' },
    { template: getOpsxContinueCommandTemplate(), id: 'continue' },
    { template: getOpsxApplyCommandTemplate(), id: 'apply' },
    { template: getOpsxFfCommandTemplate(), id: 'ff' },
    { template: getOpsxSyncCommandTemplate(), id: 'sync' },
    { template: getOpsxArchiveCommandTemplate(), id: 'archive' },
    { template: getOpsxBulkArchiveCommandTemplate(), id: 'bulk-archive' },
    { template: getOpsxVerifyCommandTemplate(), id: 'verify' },
    { template: getOpsxOnboardCommandTemplate(), id: 'onboard' },
    { template: getOpsxProposeCommandTemplate(), id: 'propose' },
  ];

  if (!workflowFilter) return all;

  const filterSet = new Set(workflowFilter);
  return all.filter(entry => filterSet.has(entry.id));
}

/**
 * Converts command templates to CommandContent array, optionally filtered by workflow IDs.
 *
 * @param workflowFilter - If provided, only return contents whose id is in this array
 * @param toolId - Optional tool identifier used for explicit tool-specific workflow transforms
 */
export function getCommandContents(
  workflowFilter?: readonly string[],
  toolId?: string
): CommandContent[] {
  const commandTemplates = getCommandTemplates(workflowFilter);
  return commandTemplates.map(({ template, id }) => ({
    id,
    name: template.name,
    description: template.description,
    category: template.category,
    tags: template.tags,
    body: transformWorkflowInstructions(toolId, id, template.content),
  }));
}

/**
 * Generates skill file content with YAML frontmatter.
 *
 * @param template - The skill template
 * @param generatedByVersion - The OpenSpec version to embed in the file
 * @param transformInstructions - Optional callback to transform the instructions content
 */
export function generateSkillContent(
  template: SkillTemplate,
  generatedByVersion: string,
  transformInstructions?: (instructions: string) => string
): string {
  const instructions = transformInstructions
    ? transformInstructions(template.instructions)
    : template.instructions;

  return `---
name: ${template.name}
description: ${template.description}
license: ${template.license || 'MIT'}
compatibility: ${template.compatibility || 'Requires openspec CLI.'}
metadata:
  author: ${template.metadata?.author || 'openspec'}
  version: "${template.metadata?.version || '1.0'}"
  generatedBy: "${generatedByVersion}"
---

${instructions}
`;
}
