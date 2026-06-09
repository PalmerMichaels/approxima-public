export const roles = ['Engineering Manager', 'Repo Maintainer', 'Code Reviewer', 'Sandbox Operator'] as const;
export type Role = (typeof roles)[number];

export const statuses = ['Intake', 'Scoped', 'Coding', 'Validating', 'Ready to Merge', 'Merged'] as const;
export type WorkStatus = (typeof statuses)[number];

export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';
export type RiskLevel = 'Low' | 'Medium' | 'High';
export type CheckStatus = 'pass' | 'warn' | 'fail' | 'pending';

export interface WorkspaceProfile {
  id: string;
  orgName: string;
  teamSize: number;
  releaseWindow: string;
  guardrails: string[];
  complianceMode: 'Demo only' | 'Internal dry run' | 'Production gated';
}

export interface Project {
  id: string;
  name: string;
  repo: string;
  objective: string;
  language: string;
  owner: string;
  risk: RiskLevel;
  integrationIds: string[];
}

export interface WorkflowCheck {
  name: string;
  status: CheckStatus;
  evidence: string;
  durationSec: number;
}

export interface BuildTask {
  id: string;
  projectId: string;
  title: string;
  source: string;
  description: string;
  status: WorkStatus;
  assignedRole: Role;
  priority: Priority;
  estimateHours: number;
  sandbox: string;
  lastUpdated: string;
  agentPlan: string[];
  checks: WorkflowCheck[];
}

export interface Integration {
  id: string;
  name: string;
  category: 'Source control' | 'Issue tracker' | 'CI runner' | 'Sandbox' | 'ChatOps';
  status: 'Mock connected' | 'Mock limited' | 'Not connected';
  scopes: string[];
  lastEvent: string;
}

export interface ReadinessSummary {
  total: number;
  passed: number;
  warnings: number;
  failed: number;
  pending: number;
  score: number;
  label: 'Blocked' | 'Needs validation' | 'Reviewing' | 'Ready';
}

export interface RoleSummary {
  role: Role;
  visibleCount: number;
  actionableCount: number;
  blockedCount: number;
  averageReadiness: number;
}

export const onboardingSteps = [
  {
    title: 'Connect mocked work sources',
    detail: 'Import synthetic tickets, repositories, CI signals, and team preferences without real credentials.'
  },
  {
    title: 'Define merge guardrails',
    detail: 'Set protected file paths, review requirements, sandbox policies, and release windows.'
  },
  {
    title: 'Let agents draft the work packet',
    detail: 'The demo scopes a task, proposes an implementation plan, and routes it to the right role.'
  },
  {
    title: 'Validate in a sandbox',
    detail: 'Mocked tests, migration checks, accessibility checks, and replay evidence gate each merge.'
  }
];

export const seedWorkspace: WorkspaceProfile = {
  id: 'workspace-riverline',
  orgName: 'Riverline Software Lab',
  teamSize: 18,
  releaseWindow: 'Tue and Thu, 10:00-14:00 local',
  guardrails: ['No credential changes', 'Require human approval', 'Run sandbox replay', 'Block failed checks'],
  complianceMode: 'Demo only'
};

export const seedIntegrations: Integration[] = [
  {
    id: 'mock-git',
    name: 'Mock Git Provider',
    category: 'Source control',
    status: 'Mock connected',
    scopes: ['read repositories', 'open draft changes', 'write synthetic pull requests'],
    lastEvent: 'Opened draft change CL-204 for checkout retry logic'
  },
  {
    id: 'mock-issues',
    name: 'Mock Issue Tracker',
    category: 'Issue tracker',
    status: 'Mock connected',
    scopes: ['read synthetic tickets', 'sync task status', 'attach sandbox notes'],
    lastEvent: 'Linked bug SUP-118 to payment recovery project'
  },
  {
    id: 'mock-ci',
    name: 'Mock CI Runner',
    category: 'CI runner',
    status: 'Mock limited',
    scopes: ['run local test plan', 'report deterministic check states'],
    lastEvent: 'Completed 42 synthetic unit tests in 91 seconds'
  },
  {
    id: 'mock-sandbox',
    name: 'Ephemeral Sandbox Pool',
    category: 'Sandbox',
    status: 'Mock connected',
    scopes: ['create isolated env', 'seed sample data', 'replay user journeys'],
    lastEvent: 'Destroyed sandbox env-demo-17 after replay evidence was saved'
  },
  {
    id: 'mock-chatops',
    name: 'Mock Team Room',
    category: 'ChatOps',
    status: 'Mock connected',
    scopes: ['post status summaries', 'request approvals'],
    lastEvent: 'Asked reviewer for approval on analytics cache update'
  }
];

export const seedProjects: Project[] = [
  {
    id: 'project-checkout',
    name: 'Checkout Resilience Upgrade',
    repo: 'riverline/web-checkout',
    objective: 'Reduce failed recoverable payments after dependency updates.',
    language: 'TypeScript',
    owner: 'Platform Experience',
    risk: 'High',
    integrationIds: ['mock-git', 'mock-issues', 'mock-ci', 'mock-sandbox', 'mock-chatops']
  },
  {
    id: 'project-analytics',
    name: 'Telemetry Backfill Assistant',
    repo: 'riverline/event-pipeline',
    objective: 'Repair missing analytics events after schema drift using guarded migrations.',
    language: 'Python',
    owner: 'Data Products',
    risk: 'Medium',
    integrationIds: ['mock-git', 'mock-ci', 'mock-sandbox']
  },
  {
    id: 'project-support',
    name: 'Support Workflow Polish',
    repo: 'riverline/support-console',
    objective: 'Automate small UI repairs and test coverage for internal support tools.',
    language: 'React',
    owner: 'Customer Ops',
    risk: 'Low',
    integrationIds: ['mock-git', 'mock-issues', 'mock-ci', 'mock-chatops']
  }
];

export const seedTasks: BuildTask[] = [
  {
    id: 'task-101',
    projectId: 'project-checkout',
    title: 'Scope retry-state regression',
    source: 'Synthetic bug report SUP-118',
    description: 'Checkout sessions lose retry context when a recoverable payment failure is followed by a coupon edit.',
    status: 'Intake',
    assignedRole: 'Engineering Manager',
    priority: 'Critical',
    estimateHours: 6,
    sandbox: 'Not started',
    lastUpdated: '08:32',
    agentPlan: [
      'Read synthetic bug report and group affected flows',
      'Identify state transition that drops retry context',
      'Draft acceptance criteria before code generation'
    ],
    checks: [
      {
        name: 'acceptance criteria',
        status: 'pending',
        evidence: 'Awaiting manager scope confirmation',
        durationSec: 0
      }
    ]
  },
  {
    id: 'task-102',
    projectId: 'project-checkout',
    title: 'Patch coupon retry state machine',
    source: 'Scoped work packet WP-204',
    description: 'Apply a minimal state machine update and preserve previous retry metadata through coupon recalculation.',
    status: 'Scoped',
    assignedRole: 'Repo Maintainer',
    priority: 'High',
    estimateHours: 3,
    sandbox: 'Queued for branch synthesis',
    lastUpdated: '09:10',
    agentPlan: [
      'Create a small branch from the synthetic mainline',
      'Add a guard for retry context when coupon values change',
      'Generate focused tests for coupon plus retry flows'
    ],
    checks: [
      {
        name: 'scope completeness',
        status: 'pass',
        evidence: 'Inputs, expected state, and non-goals captured',
        durationSec: 52
      },
      {
        name: 'owner approval',
        status: 'pass',
        evidence: 'Platform Experience accepted the work packet',
        durationSec: 18
      }
    ]
  },
  {
    id: 'task-103',
    projectId: 'project-checkout',
    title: 'Generate payment recovery tests',
    source: 'Agent-created test gap',
    description: 'Add deterministic tests for expired cards, coupon edits, and resumed payment attempts.',
    status: 'Coding',
    assignedRole: 'Repo Maintainer',
    priority: 'Medium',
    estimateHours: 2,
    sandbox: 'Branch env-demo-14 is active',
    lastUpdated: '09:44',
    agentPlan: [
      'Map existing synthetic fixtures to retry scenarios',
      'Create new test cases without touching payment credentials',
      'Run local checkout unit suite before sandbox handoff'
    ],
    checks: [
      {
        name: 'branch created',
        status: 'pass',
        evidence: 'Mock branch agent/task-103 opened',
        durationSec: 12
      },
      {
        name: 'unit tests',
        status: 'pending',
        evidence: 'Waiting for generated tests to run',
        durationSec: 0
      }
    ]
  },
  {
    id: 'task-104',
    projectId: 'project-checkout',
    title: 'Replay checkout recovery journey',
    source: 'Sandbox validation request',
    description: 'Run a mocked browser replay that starts with a recoverable payment failure, edits a coupon, and completes checkout.',
    status: 'Validating',
    assignedRole: 'Sandbox Operator',
    priority: 'High',
    estimateHours: 1,
    sandbox: 'env-demo-17',
    lastUpdated: '10:12',
    agentPlan: [
      'Seed synthetic cart and declined-card fixture',
      'Replay recovery path with coupon edit in isolated sandbox',
      'Attach test, console, and state-diff evidence'
    ],
    checks: [
      {
        name: 'unit tests',
        status: 'pass',
        evidence: '42 synthetic tests passed',
        durationSec: 91
      },
      {
        name: 'browser replay',
        status: 'pending',
        evidence: 'Replay queued in env-demo-17',
        durationSec: 0
      },
      {
        name: 'accessibility smoke',
        status: 'warn',
        evidence: 'Coupon warning text should be shorter on mobile',
        durationSec: 34
      }
    ]
  },
  {
    id: 'task-105',
    projectId: 'project-analytics',
    title: 'Review schema backfill guard',
    source: 'Synthetic migration task DATA-62',
    description: 'Confirm the generated migration skips unknown event versions and writes a dry-run report before merge.',
    status: 'Ready to Merge',
    assignedRole: 'Code Reviewer',
    priority: 'High',
    estimateHours: 2,
    sandbox: 'env-demo-11 evidence archived',
    lastUpdated: '10:20',
    agentPlan: [
      'Review generated migration diff',
      'Confirm dry-run report includes skipped rows',
      'Record human approval before maintainer merge'
    ],
    checks: [
      {
        name: 'migration dry run',
        status: 'pass',
        evidence: '1,240 synthetic events processed with 19 skipped',
        durationSec: 73
      },
      {
        name: 'sandbox replay',
        status: 'pass',
        evidence: 'Backfill report generated without external systems',
        durationSec: 44
      }
    ]
  },
  {
    id: 'task-106',
    projectId: 'project-support',
    title: 'Merge keyboard shortcut polish',
    source: 'Synthetic support request OPS-88',
    description: 'Merge an approved internal support-console shortcut repair after all mocked checks and review gates pass.',
    status: 'Ready to Merge',
    assignedRole: 'Repo Maintainer',
    priority: 'Low',
    estimateHours: 1,
    sandbox: 'env-demo-06 evidence archived',
    lastUpdated: '10:31',
    agentPlan: [
      'Confirm approval note is attached',
      'Merge mock pull request during release window',
      'Post completion summary to team room'
    ],
    checks: [
      {
        name: 'unit tests',
        status: 'pass',
        evidence: '18 support-console tests passed',
        durationSec: 28
      },
      {
        name: 'human review',
        status: 'pass',
        evidence: 'Reviewer approved shortcut repair',
        durationSec: 16
      },
      {
        name: 'sandbox replay',
        status: 'pass',
        evidence: 'Keyboard-only journey completed',
        durationSec: 51
      }
    ]
  },
  {
    id: 'task-107',
    projectId: 'project-support',
    title: 'Publish support-console cleanup summary',
    source: 'Synthetic release note',
    description: 'Summarize merged maintenance work and link evidence from the mocked integration trail.',
    status: 'Merged',
    assignedRole: 'Engineering Manager',
    priority: 'Low',
    estimateHours: 1,
    sandbox: 'Completed',
    lastUpdated: '10:50',
    agentPlan: [
      'Generate concise release summary',
      'Attach synthetic evidence bundle',
      'Close linked issue in mock tracker'
    ],
    checks: [
      {
        name: 'release summary',
        status: 'pass',
        evidence: 'Posted to mock team room',
        durationSec: 10
      }
    ]
  }
];

export function calculateReadiness(task: Pick<BuildTask, 'checks'>): ReadinessSummary {
  const total = task.checks.length;
  const passed = task.checks.filter((check) => check.status === 'pass').length;
  const warnings = task.checks.filter((check) => check.status === 'warn').length;
  const failed = task.checks.filter((check) => check.status === 'fail').length;
  const pending = task.checks.filter((check) => check.status === 'pending').length;
  const score = total === 0 ? 0 : Math.round(((passed + warnings * 0.5) / total) * 100);
  const label = failed > 0 ? 'Blocked' : pending > 0 ? 'Needs validation' : score >= 80 ? 'Ready' : 'Reviewing';

  return { total, passed, warnings, failed, pending, score, label };
}

export function getVisibleTasks(tasks: BuildTask[], role: Role): BuildTask[] {
  if (role === 'Engineering Manager') return tasks;

  return tasks.filter((task) => {
    if (task.assignedRole === role) return true;
    if (role === 'Repo Maintainer') return ['Scoped', 'Coding', 'Ready to Merge', 'Merged'].includes(task.status);
    if (role === 'Code Reviewer') return ['Validating', 'Ready to Merge'].includes(task.status);
    return ['Coding', 'Validating'].includes(task.status) || calculateReadiness(task).pending > 0;
  });
}

export function hasHumanApproval(task: BuildTask): boolean {
  return task.checks.some((check) => check.name === 'human review' && check.status === 'pass');
}

export function nextActionForRole(task: BuildTask, role: Role): string | null {
  if (role === 'Engineering Manager' && task.status === 'Intake') return 'Scope work packet';
  if (role === 'Repo Maintainer' && task.status === 'Scoped') return 'Create implementation branch';
  if (role === 'Repo Maintainer' && task.status === 'Coding') return 'Hand to sandbox';
  if (role === 'Sandbox Operator' && task.status === 'Validating' && calculateReadiness(task).failed === 0) {
    return 'Complete sandbox validation';
  }
  if (role === 'Code Reviewer' && task.status === 'Ready to Merge' && !hasHumanApproval(task)) return 'Approve change';
  if (role === 'Repo Maintainer' && task.status === 'Ready to Merge' && hasHumanApproval(task)) return 'Merge change';
  return null;
}

export function advanceTask(task: BuildTask, role: Role): BuildTask {
  const action = nextActionForRole(task, role);
  if (!action) return task;

  if (action === 'Scope work packet') {
    return {
      ...task,
      status: 'Scoped',
      assignedRole: 'Repo Maintainer',
      lastUpdated: 'now',
      checks: replaceOrAppendCheck(task.checks, {
        name: 'acceptance criteria',
        status: 'pass',
        evidence: 'Synthetic scope, risks, non-goals, and expected behavior captured',
        durationSec: 31
      })
    };
  }

  if (action === 'Create implementation branch') {
    return {
      ...task,
      status: 'Coding',
      assignedRole: 'Repo Maintainer',
      sandbox: 'Branch env-demo-new is active',
      lastUpdated: 'now',
      checks: replaceOrAppendCheck(task.checks, {
        name: 'branch created',
        status: 'pass',
        evidence: `Mock branch agent/${task.id} opened from synthetic mainline`,
        durationSec: 14
      })
    };
  }

  if (action === 'Hand to sandbox') {
    return {
      ...task,
      status: 'Validating',
      assignedRole: 'Sandbox Operator',
      sandbox: 'env-demo-new validation queued',
      lastUpdated: 'now',
      checks: replaceOrAppendCheck(task.checks, {
        name: 'sandbox replay',
        status: 'pending',
        evidence: 'Waiting for deterministic replay in isolated mock environment',
        durationSec: 0
      })
    };
  }

  if (action === 'Complete sandbox validation') {
    return {
      ...task,
      status: 'Ready to Merge',
      assignedRole: 'Code Reviewer',
      sandbox: 'env-demo-new evidence archived',
      lastUpdated: 'now',
      checks: task.checks.map((check) =>
        check.status === 'pending'
          ? { ...check, status: 'pass', evidence: `${check.evidence}; deterministic replay completed`, durationSec: 42 }
          : check
      )
    };
  }

  if (action === 'Approve change') {
    return {
      ...task,
      assignedRole: 'Repo Maintainer',
      lastUpdated: 'now',
      checks: replaceOrAppendCheck(task.checks, {
        name: 'human review',
        status: 'pass',
        evidence: 'Reviewer approved synthetic change after reading sandbox evidence',
        durationSec: 24
      })
    };
  }

  return {
    ...task,
    status: 'Merged',
    assignedRole: 'Engineering Manager',
    sandbox: 'Completed',
    lastUpdated: 'now',
    checks: replaceOrAppendCheck(task.checks, {
      name: 'merge record',
      status: 'pass',
      evidence: 'Mock pull request merged and synthetic issue closed',
      durationSec: 11
    })
  };
}

export function deriveRoleSummary(tasks: BuildTask[], role: Role): RoleSummary {
  const visibleTasks = getVisibleTasks(tasks, role);
  const actionableCount = visibleTasks.filter((task) => nextActionForRole(task, role)).length;
  const blockedCount = visibleTasks.filter((task) => calculateReadiness(task).label === 'Blocked').length;
  const averageReadiness = visibleTasks.length
    ? Math.round(visibleTasks.reduce((sum, task) => sum + calculateReadiness(task).score, 0) / visibleTasks.length)
    : 0;

  return {
    role,
    visibleCount: visibleTasks.length,
    actionableCount,
    blockedCount,
    averageReadiness
  };
}

export function createAgentPlan(project: Project): string[] {
  return [
    `Inspect ${project.repo} using synthetic code metadata`,
    `Scope the smallest safe change for ${project.objective.toLowerCase()}`,
    `Generate branch, tests, sandbox replay, and merge notes for ${project.language}`
  ];
}

function replaceOrAppendCheck(checks: WorkflowCheck[], next: WorkflowCheck): WorkflowCheck[] {
  const exists = checks.some((check) => check.name === next.name);
  if (!exists) return [...checks, next];
  return checks.map((check) => (check.name === next.name ? next : check));
}
