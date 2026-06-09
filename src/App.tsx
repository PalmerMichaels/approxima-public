import { FormEvent, useState } from 'react';
import {
  advanceTask,
  calculateReadiness,
  createAgentPlan,
  deriveRoleSummary,
  getVisibleTasks,
  nextActionForRole,
  onboardingSteps,
  roles,
  seedIntegrations,
  seedProjects,
  seedTasks,
  seedWorkspace,
  statuses,
  type BuildTask,
  type Project,
  type RiskLevel,
  type Role,
  type WorkspaceProfile
} from './lib/workflow';

interface ProjectDraft {
  name: string;
  repo: string;
  objective: string;
  language: string;
  risk: RiskLevel;
}

const defaultDraft: ProjectDraft = {
  name: 'Dependency Upgrade Steward',
  repo: 'riverline/package-maintenance',
  objective: 'Safely upgrade routine packages with tests, replay evidence, and a gated merge.',
  language: 'TypeScript',
  risk: 'Medium'
};

function App() {
  const [role, setRole] = useState<Role>('Engineering Manager');
  const [workspace, setWorkspace] = useState<WorkspaceProfile>(seedWorkspace);
  const [projects, setProjects] = useState<Project[]>(seedProjects);
  const [tasks, setTasks] = useState<BuildTask[]>(seedTasks);
  const [selectedProjectId, setSelectedProjectId] = useState(seedProjects[0].id);
  const [projectDraft, setProjectDraft] = useState<ProjectDraft>(defaultDraft);
  const [onboardingComplete, setOnboardingComplete] = useState(false);

  const selectedProject = projects.find((project) => project.id === selectedProjectId) ?? projects[0];
  const selectedProjectTasks = tasks.filter((task) => task.projectId === selectedProject.id);
  const visibleTasks = getVisibleTasks(selectedProjectTasks, role);
  const roleSummary = deriveRoleSummary(tasks, role);
  const projectReadiness = selectedProjectTasks.length
    ? Math.round(
        selectedProjectTasks.reduce((sum, task) => sum + calculateReadiness(task).score, 0) / selectedProjectTasks.length
      )
    : 0;

  const advanceVisibleTask = (taskId: string) => {
    setTasks((current) => current.map((task) => (task.id === taskId ? advanceTask(task, role) : task)));
  };

  const resetDemo = () => {
    setRole('Engineering Manager');
    setWorkspace(seedWorkspace);
    setProjects(seedProjects);
    setTasks(seedTasks);
    setSelectedProjectId(seedProjects[0].id);
    setProjectDraft(defaultDraft);
    setOnboardingComplete(false);
  };

  const createProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const id = `project-${projectDraft.repo.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${projects.length + 1}`;
    const project: Project = {
      id,
      name: projectDraft.name.trim() || defaultDraft.name,
      repo: projectDraft.repo.trim() || defaultDraft.repo,
      objective: projectDraft.objective.trim() || defaultDraft.objective,
      language: projectDraft.language.trim() || defaultDraft.language,
      owner: 'Synthetic Platform Team',
      risk: projectDraft.risk,
      integrationIds: ['mock-git', 'mock-issues', 'mock-ci', 'mock-sandbox']
    };
    const task: BuildTask = {
      id: `task-${200 + projects.length}`,
      projectId: id,
      title: `Scope ${project.name.toLowerCase()}`,
      source: 'Manual clean-room demo setup',
      description: project.objective,
      status: 'Intake',
      assignedRole: 'Engineering Manager',
      priority: project.risk === 'High' ? 'High' : 'Medium',
      estimateHours: project.risk === 'High' ? 5 : 3,
      sandbox: 'Not started',
      lastUpdated: 'now',
      agentPlan: createAgentPlan(project),
      checks: [
        {
          name: 'acceptance criteria',
          status: 'pending',
          evidence: 'New synthetic project awaits scoping',
          durationSec: 0
        }
      ]
    };

    setProjects((current) => [...current, project]);
    setTasks((current) => [...current, task]);
    setSelectedProjectId(id);
    setProjectDraft(defaultDraft);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Clean-room public implementation</p>
          <h1>Autobuild Console</h1>
          <p>
            A local, synthetic web app that demonstrates how routine software work can be scoped, coded, validated in
            sandboxes, reviewed by humans, and merged through role-aware controls.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#workflow">
              Open workflow
            </a>
            <a className="button secondary" href="#setup">
              Configure workspace
            </a>
            <button className="button ghost" type="button" onClick={resetDemo}>
              Reset demo data
            </button>
          </div>
        </div>
        <CleanRoomCard />
      </header>

      <section className="metric-strip" aria-label="Workspace metrics">
        <Metric label="Visible tasks" value={roleSummary.visibleCount.toString()} detail={`for ${role}`} />
        <Metric label="Actionable now" value={roleSummary.actionableCount.toString()} detail="role-gated controls" />
        <Metric label="Avg readiness" value={`${roleSummary.averageReadiness}%`} detail="synthetic check score" />
        <Metric label="Selected project" value={`${projectReadiness}%`} detail={selectedProject.name} />
      </section>

      <main>
        <section className="panel onboarding-panel" aria-labelledby="onboarding-title">
          <div>
            <p className="eyebrow">Onboarding</p>
            <h2 id="onboarding-title">Start with safe automation boundaries</h2>
            <p>
              The demo onboarding flow captures mocked integrations, release preferences, and guardrails before any
              generated change can move toward merge.
            </p>
          </div>
          <div className="step-grid">
            {onboardingSteps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </article>
            ))}
          </div>
          <button className="button primary compact" type="button" onClick={() => setOnboardingComplete(true)}>
            {onboardingComplete ? 'Onboarding completed' : 'Mark onboarding complete'}
          </button>
        </section>

        <section className="two-column" id="setup">
          <article className="panel">
            <p className="eyebrow">Workspace setup</p>
            <h2>{workspace.orgName}</h2>
            <label>
              Team size
              <input
                type="number"
                min="1"
                value={workspace.teamSize}
                onChange={(event) => setWorkspace({ ...workspace, teamSize: Number(event.target.value) })}
              />
            </label>
            <label>
              Release window
              <input
                value={workspace.releaseWindow}
                onChange={(event) => setWorkspace({ ...workspace, releaseWindow: event.target.value })}
              />
            </label>
            <label>
              Mode
              <select
                value={workspace.complianceMode}
                onChange={(event) =>
                  setWorkspace({
                    ...workspace,
                    complianceMode: event.target.value as WorkspaceProfile['complianceMode']
                  })
                }
              >
                <option>Demo only</option>
                <option>Internal dry run</option>
                <option>Production gated</option>
              </select>
            </label>
            <div className="guardrail-list">
              {workspace.guardrails.map((guardrail) => (
                <span key={guardrail}>{guardrail}</span>
              ))}
            </div>
          </article>

          <article className="panel">
            <p className="eyebrow">Project setup</p>
            <h2>Create a synthetic workstream</h2>
            <form className="project-form" onSubmit={createProject}>
              <label>
                Project name
                <input
                  value={projectDraft.name}
                  onChange={(event) => setProjectDraft({ ...projectDraft, name: event.target.value })}
                />
              </label>
              <label>
                Repository
                <input
                  value={projectDraft.repo}
                  onChange={(event) => setProjectDraft({ ...projectDraft, repo: event.target.value })}
                />
              </label>
              <label>
                Objective
                <textarea
                  value={projectDraft.objective}
                  onChange={(event) => setProjectDraft({ ...projectDraft, objective: event.target.value })}
                />
              </label>
              <div className="form-row">
                <label>
                  Language
                  <input
                    value={projectDraft.language}
                    onChange={(event) => setProjectDraft({ ...projectDraft, language: event.target.value })}
                  />
                </label>
                <label>
                  Risk
                  <select
                    value={projectDraft.risk}
                    onChange={(event) => setProjectDraft({ ...projectDraft, risk: event.target.value as RiskLevel })}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </label>
              </div>
              <button className="button secondary" type="submit">
                Add project and intake task
              </button>
            </form>
          </article>
        </section>

        <section className="panel workflow-panel" id="workflow" aria-labelledby="workflow-title">
          <div className="workflow-header">
            <div>
              <p className="eyebrow">Core workflow</p>
              <h2 id="workflow-title">Scope, code, validate, review, merge</h2>
              <p>Switch roles to see the task board, actions, and visibility change for each participant.</p>
            </div>
            <RoleSwitcher role={role} onRoleChange={setRole} />
          </div>

          <div className="project-tabs" aria-label="Projects">
            {projects.map((project) => (
              <button
                className={project.id === selectedProject.id ? 'active' : ''}
                key={project.id}
                type="button"
                onClick={() => setSelectedProjectId(project.id)}
              >
                <strong>{project.name}</strong>
                <span>{project.repo}</span>
              </button>
            ))}
          </div>

          <ProjectBrief project={selectedProject} taskCount={selectedProjectTasks.length} readiness={projectReadiness} />

          <div className="kanban" aria-label="Role-aware task board">
            {statuses.map((status) => (
              <section className="kanban-column" key={status}>
                <h3>{status}</h3>
                {visibleTasks.filter((task) => task.status === status).length === 0 ? (
                  <p className="empty-column">No visible tasks</p>
                ) : (
                  visibleTasks
                    .filter((task) => task.status === status)
                    .map((task) => (
                      <TaskCard key={task.id} role={role} task={task} onAdvance={() => advanceVisibleTask(task.id)} />
                    ))
                )}
              </section>
            ))}
          </div>
        </section>

        <section className="panel integrations-panel" aria-labelledby="integrations-title">
          <div>
            <p className="eyebrow">Mock integrations</p>
            <h2 id="integrations-title">No credentials, no external writes</h2>
            <p>
              Every integration below is an in-memory stand-in for a production service. The app never calls GitHub,
              CI providers, chat tools, issue trackers, model APIs, or sandbox vendors.
            </p>
          </div>
          <div className="integration-grid">
            {seedIntegrations.map((integration) => (
              <article className="integration-card" key={integration.id}>
                <div>
                  <span className={`status-pill ${integration.status.toLowerCase().replace(/\s+/g, '-')}`}>
                    {integration.status}
                  </span>
                  <h3>{integration.name}</h3>
                  <p>{integration.category}</p>
                </div>
                <ul>
                  {integration.scopes.map((scope) => (
                    <li key={scope}>{scope}</li>
                  ))}
                </ul>
                <small>{integration.lastEvent}</small>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function CleanRoomCard() {
  return (
    <aside className="clean-room-card" aria-label="Clean-room disclaimer">
      <p className="eyebrow">Public demo boundaries</p>
      <h2>Synthetic and local only</h2>
      <p>
        This is an original clean-room implementation. It uses generated sample data, mocked integrations, and
        deterministic rules. It is not affiliated with any company, YC, or a third-party service.
      </p>
      <div className="boundary-list">
        <span>No proprietary assets</span>
        <span>No credentials</span>
        <span>No external APIs</span>
        <span>No regulated decisions</span>
      </div>
    </aside>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function RoleSwitcher({ role, onRoleChange }: { role: Role; onRoleChange: (role: Role) => void }) {
  return (
    <div className="role-switcher" aria-label="Role switcher">
      {roles.map((roleOption) => (
        <button
          className={roleOption === role ? 'active' : ''}
          key={roleOption}
          type="button"
          onClick={() => onRoleChange(roleOption)}
        >
          {roleOption}
        </button>
      ))}
    </div>
  );
}

function ProjectBrief({ project, taskCount, readiness }: { project: Project; taskCount: number; readiness: number }) {
  return (
    <article className="project-brief">
      <div>
        <p className="eyebrow">Selected workstream</p>
        <h3>{project.name}</h3>
        <p>{project.objective}</p>
      </div>
      <dl>
        <div>
          <dt>Repository</dt>
          <dd>{project.repo}</dd>
        </div>
        <div>
          <dt>Language</dt>
          <dd>{project.language}</dd>
        </div>
        <div>
          <dt>Risk</dt>
          <dd>{project.risk}</dd>
        </div>
        <div>
          <dt>Tasks</dt>
          <dd>{taskCount}</dd>
        </div>
        <div>
          <dt>Readiness</dt>
          <dd>{readiness}%</dd>
        </div>
      </dl>
    </article>
  );
}

function TaskCard({ task, role, onAdvance }: { task: BuildTask; role: Role; onAdvance: () => void }) {
  const readiness = calculateReadiness(task);
  const nextAction = nextActionForRole(task, role);

  return (
    <article className="task-card">
      <div className="task-card-header">
        <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
        <span>{task.estimateHours}h est</span>
      </div>
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <div className="task-meta">
        <span>{task.source}</span>
        <span>{task.sandbox}</span>
        <span>Assigned: {task.assignedRole}</span>
      </div>
      <div className="readiness">
        <div>
          <strong>{readiness.score}%</strong>
          <span>{readiness.label}</span>
        </div>
        <progress max="100" value={readiness.score} aria-label={`${task.title} readiness`} />
      </div>
      <details>
        <summary>Agent plan and evidence</summary>
        <ol>
          {task.agentPlan.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="check-list">
          {task.checks.map((check) => (
            <span className={`check check-${check.status}`} key={check.name}>
              {check.name}: {check.status}
            </span>
          ))}
        </div>
      </details>
      {nextAction ? (
        <button className="button primary full" type="button" onClick={onAdvance}>
          {nextAction}
        </button>
      ) : (
        <span className="no-action">No action for {role}</span>
      )}
    </article>
  );
}

export default App;
