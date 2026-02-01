# WorkflowsIQ V2 - Design Specification

## 1. V2 NAV + PAGE MAP (Desktop)

**Philosophy**: A flattened hierarchy that emphasizes visibility of state. "Everything is reachable in one click" where possible.

### Global Navigation (Sidebar)
A persistent thin sidebar on the left (56px collapsed / 240px expanded).
- **Logo/Workspace**: Top left (WorkflowsIQ icon).
- **Primary Nav**:
  - `[Dashboard]` (Grid icon) - Overview
  - `[Workflows]` (Flowchart icon) - The core list
  - `[Runs]` (Play/History icon) - Execution logs
  - `[Connections]` (Plug icon) - Integrations
- **Secondary Nav (Bottom)**:
  - `[Devices]` (Keyboard icon) - Coming soon
  - `[Settings]` (Gear icon) - Profile, Billing, Security
  - `[User Profile]` (Avatar) - Mini menu

### Page Map
- `/` (Landing) -> Public
- `/wizard` (Onboarding) -> Auth required (if not complete)
- `/dashboard` -> Auth required
- `/workflows` -> List of flows
- `/workflows/[id]` -> Editor (The "IDE" of the app)
- `/runs` -> History
- `/connections` -> Management of auth tokens
- `/devices` -> Hardware integrations (Placeholder)
- `/settings` -> User config

---

## 2. V2 SCREEN DESIGNS (High Fidelity Descriptions)

### A) Landing (/)
*Objective: Conversion. Trust. Technical competence.*

- **Layout**: Single column, centered content, ultra-minimal header. dark/obsidian background.
- **Header**: Logo (left), "Sign In" (right, subtle ghost button).
- **Hero Section**:
  - Headline: "Deterministic Automation for Professionals."
  - Subhead: "The visual scripting engine for your work tools. No magic, just logic. Tokens never leave your secure vault."
  - **Primary CTA**: "Continue with Google" (Standard Google button but styled to fit dark theme - white background, dark text).
  - **Secondary CTA**: "View Documentation" or "See how it works" (Underlined link).
- **Trust Section**: 
  - Row of monochrome icons: "SOC2 Compliant (ready)", "Client-side Encryption", "Open Source Core".
  - Code snippet visual: A fake terminal window showing a successful workflow run log.
- **Footer**: Simple links. Copyright.

### B) Onboarding Wizard (/wizard)
*Objective: Frictionless setup. Get to "First Value" fast.*

- **Layout**: Center modal dialog (600px width) on a blurred backdrop.
- **Progress Stepper**: Top of modal. Dots with labels: 1. Auth -> 2. Connect -> 3. Template -> 4. Ready.
- **Step 1: Welcome**: "Welcome to WorkflowsIQ". Short text about privacy. CTA: "Start Setup".
- **Step 2: Connect Apps** (The core friction point):
  - "Connect your verified identity".
  - Two cards side-by-side:
    - [Google] (checked if logged in)
    - [Notion] "Connect" button.
  - *Note*: If user skips Notion, warn gently "Some templates won't work".
- **Step 3: First Workflow**:
  - "Pick your starter workflow":
    - Card: "Daily Brief" (Summarize Calendar -> Notion)
    - Card: "Meeting Notes" (Create Notion page for next event)
  - CTA: "Install & Finish".
- **Loading State**: "Provisioning secure vault..." (Fake 2s loader to build anticipation).

### C) Callback Screens (/callback/google, /callback/notion)
*Objective: Reassurance & Redirection.*

- **Layout**: Full screen, centered card.
- **Success State**:
  - Big Green Checkmark (animated).
  - Text: "Notion Connected Successfully".
  - Subtext: "Scope granted: Read/Write Pages".
  - Auto-redirecting in 3s... (Progress bar).
  - CTA: "Continue Immediately".
- **Failure State**:
  - Red Warning Icon.
  - Text: "Connection Failed".
  - Error Details (monospace font, e.g., `OAUTH_DENIED`).
  - CTA: "Retry Connection".

### D) Dashboard (/dashboard)
*Objective: Control Panel. "At a glance".*

- **Layout**: 3-Column Grid.
- **Header**: "Good Morning, Adam." (Date/Time in nice mono font).
- **Widget 1: Connection Health (Top Left)**
  - Traffic light status dots for Google, Notion.
  - "All systems nominal".
- **Widget 2: Quick Actions (Top Right)**
  - Big square buttons: "New Workflow", "Run 'Daily Brief'".
- **Widget 3: Recent Activity (Center/Bottom)**
  - List of last 5 runs.
  - Columns: Workflow Name | Status (Success/Fail) | Duration | Time.
- **Empty State**: "System idle. Create a workflow to start."

### E) Connections (/connections)
*Objective: Transparency and Management.*

- **Layout**: Grid of "Connection Cards".
- **Card Design**:
  - Header: Provider Icon (Google/Notion) + Name.
  - Badge: `CONNECTED` (Green) or `DISCONNECTED` (Gray).
  - Body:
    - "Last authenticated: 2 hours ago".
  - "Scopes: "Calendar: Read events", "Notion: Create pages"".
  - Footer (Actions):
    - [Reconnect] (Secondary).
    - [Disconnect] (Destructive, red text).
- **Disconnect Modal**:
  - "Are you sure? This will break 3 workflows: 'Daily Brief', ..."
  - Type "DISCONNECT" to confirm.

### F) Workflows List (/workflows)
*Objective: Organization.*

- **Layout**: Table/List View (Dense).
- **Header**: Search bar, Filter (Tags), [New Workflow +].
- **List Items**:
  - Icon (auto-generated based on integration, e.g., GCal+Notion).
  - Name ("Daily Standup Prep").
  - Triggers ("Cron: 9:00 AM").
  - Last Run ("Success 5m ago").
  - Actions (Hover): [Edit] [Run Now] [Logs].
- **Templates Section** (Above list if list is empty, or strictly separate tab):
  - "Start from Template": Horizontal scroll of cards.

### G) Workflow Editor (/workflows/[id])
*Objective: The "IDE". Powerful, visual, linear.*

- **Layout**: 3 Panes (Resizable).
  - **Left (Navigation/Library)**:
    - Outline of current steps (1, 2, 3...).
    - "Add Step" drawer (searchable components: "Get Event", "Create Page").
  - **Center (Canvas/Flow)**:
    - Vertical timeline view of steps.
    - Each step is a card.
    - Connecting lines (pipes) showing data flow.
    - "Add" buttons between nodes.
  - **Right (Configuration)**:
    - Context-sensitive properties panel for selected step.
    - Input fields (e.g., "Calendar ID", "Page Title").
    - "Magic Variables" dropdowns (insert output from Step 1).
- **Top Bar**:
  - Breadcrumb: Workflows / Daily Brief.
  - [Run Test] (Play button).
  - [Save] (Ctrl+S).
  - Toggle: `[Visual] | [JSON]`.
- **JSON View**: Monaco editor style. Read-only for V2 (Bidirectional editing deferred to V2.5). Shows the underlying schema.

### H) Runs (/runs) (Placeholder)
*Objective: Audit Trail.*

- **Layout**: Dense Table.
- **Columns**: ID, Workflow, Trigger, Status, Started At, Duration.
- **Status Badges**:
  - Success (Green dot).
  - Failed (Red dot).
  - Running (Blue pulsing dot).
- **Detail View (Slide-over)**:
  - Input JSON.
  - Output JSON / Logs.
  - Error stack trace if failed.

### I) Devices (/devices) (Placeholder)
*Objective: Hardware bridge.*

- **Layout**: Hero Card.
- **Content**:
  - "Local Hotkey Bridge".
  - Visual: Schematic of a keyboard talking to a cloud icon.
  - Status: "Daemon not detected".
  - CTA: "Download Local Agent (Windows / macOS coming soon)".
- **Mappings Section**:
  - "F5 -> Run Daily Brief" (Blurred out / disabled style).

### J) Settings (/settings)
*Objective: Profile and Boring stuff.*

- **Tabs**: Profile, Security, Billing.
- **Profile**: Name, Email (NextAuth), Avatar.
- **Security**:
  - "Data Handling": "We do not store your access tokens in plain text."
  - "Export Data": [Download JSON].
  - "Delete Account": Red zone.

---

## 3. COMPONENT SYSTEM (Design System Lite)

**Prefix**: `WIQ` (WorkflowsIQ)

1.  **`WIQ_Sidebar`**:
    -   Vertical flex container. Dark/Darker gray (`#111111`).
    -   Items: `WIQ_NavItem` (Icon + Label, hover highlight).
2.  **`WIQ_Button`**:
    -   Variants: `Primary` (White bg, Black text), `Secondary` (Dark gray bg, white text), `Ghost` (Text only), `Destructive` (Red text/bg).
    -   Size: Small (compact UI), Regular.
3.  **`WIQ_Card`**:
    -   Background: `#1A1A1A`. Border: `1px solid #333`. Radius: `8px`.
    -   Hover: Border color lighten.
4.  **`WIQ_StatusBadge`**:
    -   Pill shape.
    -   Colors: Green (Success), Red (Error), Blue (Running), Gray (Draft).
5.  **`WIQ_StepCard` (Editor)**:
    -   Detailed card.
    -   Header: Icon + Action Name ("Get Calendar Events").
    -   Body: Summary of config ("Last 7 days").
    -   State: Active / Selected (Border Highlight).
6.  **`WIQ_Input`**:
    -   Dark background (`#0A0A0A`).
    -   Label: Uppercase, small, tracking-wide.
    -   Focus: White border.
7.  **`WIQ_Modal`**:
    -   Backdrop blur.
    -   Slide up animation.

---

## 4. VISUAL STYLE DIRECTION

**Theme**: "Modern Industrial / Dark Mode Console"

-   **Color Palette**:
    -   **Background**: `#050505` (Nearly Black)
    -   **Surface**: `#121212` (Card/Panel)
    -   **Border**: `#2A2A2A` (Subtle separation)
    -   **Primary Accent**: `#FFFFFF` (White - maximum contrast for primary actions).
    -   **Secondary Accent**: `#3B82F6` (Electric Blue - for active states/selection).
    -   **Semantic**:
        -   Success: `#10B981` (Emerald)
        -   Error: `#EF4444` (Red)
        -   Warning: `#F59E0B` (Amber)
    -   **Text**:
        -   Primary: `#EDEDED`
        -   Secondary: `#A1A1AA`
        -   Tertiary: `#52525B`

-   **Typography**:
    -   **Headings**: *Inter* (Weight 600/700). Tight tracking.
    -   **Body**: *Inter* (Weight 400).
    -   **Code/Data**: *JetBrains Mono* or *Fira Code*. Used for IDs, JSON, Tokens.

-   **Spacing & Grid**:
    -   4pt / 8pt grid system.
    -   Compact density options for power users.
    -   `gap-4` (16px) standard between cards.

-   **Visual Language**:
    -   **Trust Cues**: Use "Audit" iconography (shields, locks, logs).
    -   **Feedback**: fast transitions (150ms). Instant hover states.
    -   **Transparency**: No "black boxes". Show the data flow mentally even if hidden visually (connecting lines).
    -   **Glassmorphism**: **Restricted**. Use blur effects ONLY for modals and backdrops. All structural panels and cards must be opaque (#121212) for readability.

---

## 5. COPY TONE RULES

*Tone: The "Senior Engineer" friend. Efficient, precise, helpful.*

-   **Do**:
    -   "Connection established."
    -   "Workflow saved."
    -   "Disconnecting will revoke access."
    -   "Run now."
-   **Don't**:
    -   "Success! You're all set! 🎉" (Too fluffy).
    -   "Oops, something went wrong." (Too vague. Use "Request failed with 403").
    -   "Let's get started!" (Use "Create first workflow").

---

## Sample Layout (Workflow Editor)

```
+-------------------------------------------------------+
|  <Back  Daily Brief           [Run] [Save]  { } JSON  |
+-------+-----------------------------+-----------------+
| Steps |                             | Settings        |
| (+)   |  [ (G) Get Events     ]     | Target: Notion  |
|       |        |                    | Page: "Journal" |
|       |  [ (N) Create Page    ]     | Content: {body} |
|       |        |                    |                 |
|       |  [ (S) Send Slack     ]     |                 |
|       |                             |                 |
+-------+-----------------------------+-----------------+
```
