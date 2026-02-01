export interface WorkflowNode {
    id: string;
    type: string; // 'trigger-schedule' | 'action-http' | 'logic-if' ...
    label: string;
    icon?: string;
    config: Record<string, any>;
    position: { x: number; y: number };
    status?: 'idle' | 'running' | 'success' | 'error';
}

export interface WorkflowEdge {
    id: string;
    source: string;
    target: string;
    sourceHandle?: string; // 'output' | 'error' | 'true' | 'false'
}

export interface Workflow {
    id: string;
    title: string;
    description?: string;
    nodes: WorkflowNode[];
    edges: WorkflowEdge[];
    // Legacy fields for list view compatibility if needed
    lastRunStatus?: 'success' | 'failed' | 'neutral';
    lastRunTime?: string;
    tags?: string[];
    active?: boolean;
}

export const MOCK_WORKFLOWS: Workflow[] = [
    {
        id: 'wf_demo_1',
        title: 'New User Onboarding (Complex)',
        description: 'Handle new user signup via Webhook, filter spam, create CRM record, and welcome email.',
        lastRunStatus: 'success',
        lastRunTime: '10 mins ago',
        tags: ['onboarding', 'crticial'],
        active: true,
        nodes: [
            {
                id: 'n_1', type: 'trigger-webhook', label: 'On User Signup',
                config: { path: '/webhooks/signup', method: 'POST' },
                position: { x: 100, y: 300 }, status: 'success'
            },
            {
                id: 'n_2', type: 'logic-if', label: 'Is Valid Email?',
                config: { variable: 'body.email', operator: 'contains', value: '@' },
                position: { x: 400, y: 300 }, status: 'success'
            },
            // True Path
            {
                id: 'n_3', type: 'action-create-record', label: 'Create User in DB',
                config: { entity: 'User', map: { email: '{{body.email}}', role: 'user' } },
                position: { x: 750, y: 200 }, status: 'success'
            },
            {
                id: 'n_4', type: 'action-http', label: 'Enrich Data (Clearbit)',
                config: { method: 'GET', url: 'https://api.clearbit.com/v2/...' },
                position: { x: 1100, y: 200 }, status: 'running'
            },
            {
                id: 'n_5', type: 'action-message', label: 'Welcome Email',
                config: { to: '{{body.email}}', subject: 'Welcome!' },
                position: { x: 1450, y: 200 }, status: 'idle'
            },
            // False Path
            {
                id: 'n_6', type: 'action-message', label: 'Log Suspicious',
                config: { channel: '#security-alerts', message: 'Invalid signup attempt' },
                position: { x: 750, y: 500 }, status: 'idle'
            },
            // Error Handler for DB
            {
                id: 'n_err', type: 'action-message', label: 'Alert Admin',
                config: { channel: '#ops', message: 'DB Insert Failed' },
                position: { x: 900, y: 400 }, status: 'idle'
            }
        ],
        edges: [
            { id: 'e_1', source: 'n_1', target: 'n_2' },
            { id: 'e_2', source: 'n_2', target: 'n_3', sourceHandle: 'true' }, // True branch
            { id: 'e_3', source: 'n_2', target: 'n_6', sourceHandle: 'false' }, // False branch
            { id: 'e_4', source: 'n_3', target: 'n_4' },
            { id: 'e_5', source: 'n_4', target: 'n_5' },
            // Error edge
            { id: 'e_err', source: 'n_3', target: 'n_err', sourceHandle: 'error' }
        ]
    }
];

// Helper to get definition by type
export const NODE_DEFINITIONS: Record<string, { label: string, icon: string, category: string }> = {
    'trigger-schedule': { label: 'Schedule', icon: 'Clock', category: 'Trigger' },
    'trigger-webhook': { label: 'Webhook', icon: 'Zap', category: 'Trigger' },
    'trigger-manual': { label: 'Manual Trigger', icon: 'Play', category: 'Trigger' },
    'action-message': { label: 'Send Message', icon: 'Send', category: 'Action' },
    'action-create-record': { label: 'Create Record', icon: 'Database', category: 'Action' },
    'action-http': { label: 'HTTP Request', icon: 'Globe', category: 'Action' },
    'logic-if': { label: 'If / Else', icon: 'Split', category: 'Logic' },
    'logic-merge': { label: 'Merge', icon: 'GitMerge', category: 'Logic' },
    'logic-delay': { label: 'Wait', icon: 'Hourglass', category: 'Logic' },
};

// --- RESTORED MOCKS ---

export interface Run {
    id: string;
    workflowName: string;
    status: 'success' | 'failed';
    duration: string;
    timestamp: string;
}

export const MOCK_RUNS: Run[] = [
    { id: 'run_1', workflowName: 'New User Onboarding', status: 'success', duration: '12s', timestamp: '10 mins ago' },
    { id: 'run_2', workflowName: 'Daily Report', status: 'success', duration: '4s', timestamp: '2 hours ago' },
    { id: 'run_3', workflowName: 'Sync Contacts', status: 'failed', duration: '45s', timestamp: '5 hours ago' },
];

export interface Template {
    id: string;
    title: string;
    description: string;
    icon: string;
}

export const MOCK_TEMPLATES: Template[] = [
    { id: 't_1', title: 'Webhook -> Slack', description: 'Post incoming webhook payloads to Slack.', icon: 'hash' },
    { id: 't_2', title: 'Daily Database Backup', description: 'Dump DB and upload to S3 every night.', icon: 'database' },
    { id: 't_3', title: 'Email Auto-Responder', description: 'Send a reply when a new email arrives.', icon: 'mail' }
];
