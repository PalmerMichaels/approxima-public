import { describe, expect, it } from 'vitest';
import {
  advanceTask,
  calculateReadiness,
  createAgentPlan,
  deriveRoleSummary,
  getVisibleTasks,
  nextActionForRole,
  seedProjects,
  seedTasks
} from './workflow';

describe('workflow domain model', () => {
  it('calculates readiness from deterministic check states', () => {
    const summary = calculateReadiness(seedTasks.find((task) => task.id === 'task-104')!);

    expect(summary.total).toBe(3);
    expect(summary.passed).toBe(1);
    expect(summary.warnings).toBe(1);
    expect(summary.pending).toBe(1);
    expect(summary.label).toBe('Needs validation');
  });

  it('filters tasks by role without hiding manager oversight', () => {
    const managerTasks = getVisibleTasks(seedTasks, 'Engineering Manager');
    const reviewerTasks = getVisibleTasks(seedTasks, 'Code Reviewer');

    expect(managerTasks).toHaveLength(seedTasks.length);
    expect(reviewerTasks.some((task) => task.status === 'Ready to Merge')).toBe(true);
    expect(reviewerTasks.every((task) => ['Validating', 'Ready to Merge'].includes(task.status))).toBe(true);
  });

  it('advances an intake task only for the correct role', () => {
    const intake = seedTasks.find((task) => task.status === 'Intake')!;

    expect(nextActionForRole(intake, 'Repo Maintainer')).toBeNull();
    const scoped = advanceTask(intake, 'Engineering Manager');

    expect(scoped.status).toBe('Scoped');
    expect(scoped.assignedRole).toBe('Repo Maintainer');
    expect(calculateReadiness(scoped).passed).toBe(1);
  });

  it('requires reviewer approval before a maintainer can merge', () => {
    const reviewTask = seedTasks.find((task) => task.id === 'task-105')!;
    const approved = advanceTask(reviewTask, 'Code Reviewer');
    const merged = advanceTask(approved, 'Repo Maintainer');

    expect(nextActionForRole(reviewTask, 'Repo Maintainer')).toBeNull();
    expect(approved.status).toBe('Ready to Merge');
    expect(merged.status).toBe('Merged');
  });

  it('summarizes visible work and creates project-specific agent plans', () => {
    const summary = deriveRoleSummary(seedTasks, 'Sandbox Operator');
    const plan = createAgentPlan(seedProjects[0]);

    expect(summary.visibleCount).toBeGreaterThan(0);
    expect(summary.actionableCount).toBeGreaterThan(0);
    expect(plan.join(' ')).toContain(seedProjects[0].repo);
  });
});
