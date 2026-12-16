# GSX Innovation Summit 2027

The official website and participant platform for **GSX Innovation Summit 2027**, backed by GirlScript Foundation.

The platform is being developed to provide event information, participant registration, team formation, competition resources, submissions, results and leaderboards.

---

## Project Overview

The project is being developed in three phases:

### Phase 1 – Public Website
- Event landing page.
- About GSX Innovation Summit.
- About GirlScript Foundation.
- Promptathon introduction and round details.
- Rewards and speakers.
- Event timeline.
- Registration information.
- FAQs and contact information.

### Phase 2 – Participant Platform
- Google authentication.
- Participant profiles.
- Solo and duo registration.
- Team formation and invitations.
- Registration review and submission.
- Participant dashboard.
- Content and resource hub.

### Phase 3 – Competition Management
- Round-wise problem statements.
- Submission management.
- Scoring and evaluation.
- Separate leaderboards.
- Qualification management.
- Result announcements.
- Grand Finale functionality.
- Administrative controls.

The application architecture should accommodate all three phases without requiring the initial website to be rebuilt.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React.js | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| GSAP | Optional advanced animations |
| Lucide | Icons |
| Playwright | Browser testing |
| Lighthouse | Performance and accessibility testing |
| GitHub | Version control |

Prefer CSS and Tailwind transitions for simple animations. GSAP should only be introduced when genuinely necessary.

---

## Design Guidelines

The actual GirlScript logo is the primary branding reference.

The approved colour-scheme PDF is the definitive reference for the website's visual palette. It contains both the light and dark themes.

### Design Principles
- Modern and minimalistic.
- Professional and slightly futuristic.
- Consistent branding.
- Clear typography and visual hierarchy.
- Responsive layouts.
- Accessible colour contrast.
- Consistent buttons, cards and navigation.

The GirlScript orange should remain the central brand colour.

Both light and dark themes should be supported while maintaining readability and visual consistency.

Significant deviations from the approved branding or colour scheme should be discussed and approved before implementation.

### Animations
Keep animations simple and purposeful.

Examples:
- Subtle fade-in effects.
- Simple hero animations.
- Button and card hover effects.
- Smooth section transitions.
- Basic interaction feedback.

Avoid complicated 3D effects, excessive scroll-triggered animations and unnecessary visual effects. Respect reduced-motion preferences.

---

## Getting Started

### Prerequisites

Install the following before starting development:

- Node.js (LTS recommended).
- npm.
- Git.
- A code editor such as Visual Studio Code.

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run lint checks |

Additional scripts may be introduced as the project develops.

---

## Suggested Project Structure

```text
project/
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── logos/
│   └── fonts/
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── sections/
│   │   └── animations/
│   ├── content/
│   ├── config/
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── styles/
│
├── tests/
├── docs/
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

The structure may evolve as additional features are introduced.

---

## Development Guidelines

### Code Quality
- Use TypeScript throughout the application.
- Prefer reusable components.
- Keep components focused and maintainable.
- Avoid unnecessary code duplication.
- Separate content and configuration from UI components.
- Use meaningful variable and component names.
- Keep dependencies to a minimum.

### Responsive Design

The website must work across desktop, laptop, tablet and mobile devices. Mobile layouts should be designed alongside desktop layouts rather than treated as an afterthought.

### Accessibility

Target WCAG 2.2 AA.

Requirements include:
- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Readable typography.
- Sufficient colour contrast.
- Appropriate image alternatives.
- Reduced-motion support.

### Performance
- Optimize images and fonts.
- Lazy-load noncritical assets.
- Avoid unnecessary client-side JavaScript.
- Prevent layout shifts.
- Test on representative mobile devices.
- Keep animations performant.

---

## Authentication & Registration

The participant platform will use Google authentication.

Only explicitly approved Symbiosis email domains will be permitted.

Important requirements:
- Maintain an approved-domain whitelist.
- Validate domains on the backend.
- Automatically create participant profiles.
- Assign unique 4-digit participant IDs.
- Support solo and duo registration.
- Assign unique 3-digit team IDs.
- Allow duo invitations and acceptance.
- Provide a registration review step before final submission.

Exact approved email domains must be confirmed before authentication is implemented.

---

## Competition Structure

The Promptathon will consist of three rounds.

| Round | Format |
|---|---|
| Round 1 | Remote |
| Round 2 | Remote |
| Round 3 | In person |

Each round will have:
- A separate problem statement.
- Its own scoring system.
- Its own leaderboard.
- Configurable qualification criteria.

The number of qualifying teams should be controlled through the backend.

---

## Leaderboards & Content

### Leaderboards
- Separate leaderboard for each round.
- Backend-controlled unlocking.
- Optional round-specific reveal videos.
- First-visit video behaviour.
- Persistent viewing status.
- Top-three podium presentation.
- Logged-in participant's own team ranking.

### Content Hub

The resource page may contain:
- Tutorials.
- Faculty and industry specialist videos.
- Chief Guest videos.
- Problem statement explanations.
- Announcements.
- Round-specific instructions.
- Leaderboard reveal videos.

Videos should use streaming or embedded playback without providing direct download access.

---

## GitHub Workflow

Follow a structured development workflow:

1. Create a feature branch.
2. Implement the assigned feature.
3. Test the changes locally.
4. Run linting, type checks and production builds.
5. Submit a pull request.
6. Review before merging into the main branch.

### Branch Naming

Suggested conventions:

```text
feature/hero-section
feature/registration
feature/authentication
feature/leaderboard
fix/navbar-responsive
fix/theme-toggle
```

Keep the main branch deployable.

Never commit:
- API secrets.
- Authentication credentials.
- Private participant information.
- Environment files containing secrets.

---

## Testing & Quality Assurance

Use the following tools:

- **Playwright:** Browser and interaction testing.
- **Lighthouse:** Performance and accessibility checks.

Release targets:

| Metric | Target |
|---|---|
| Lighthouse Performance | 95+ |
| Largest Contentful Paint | ≤ 2.5 seconds |
| Cumulative Layout Shift | ≤ 0.1 |
| Interaction to Next Paint | ≤ 200 ms |
| Accessibility | WCAG 2.2 AA |

These are targets and must be verified against production builds.

Test across different browsers, screen sizes and representative devices.

---

## Team Responsibilities

| Team | Responsibilities |
|---|---|
| Frontend | UI/UX, implementation and responsiveness |
| Backend | Authentication, database, APIs and competition management |
| Cybersecurity | Security reviews and deployment configuration |
| Media | Branding, graphics, videos and approved assets |
| Events | Schedules, rewards, rules and speaker information |
| Leadership | Approvals, scope and release authorization |

Track tasks, owners, deadlines and blockers using the team's chosen project management tool.

Progress should be reported every two days, with weekly team-lead meetings.

---

## Important Notes

- Do not invent event dates, speakers, rewards or other public information.
- Use only approved branding and media assets.
- Keep event information configurable wherever possible.
- Get approval for significant design or functional deviations.
- Do not expose private participant information.
- Keep the codebase ready for future development phases.

---

## Project Status

Development is planned in three phases.

The immediate priority is **Phase 1: the public website**.

The initial release should establish the visual identity, communicate event information clearly and provide a polished, responsive experience.

Future phases will expand the same application into a complete participant and competition management platform.

---

**GSX Innovation Summit 2027**  
*Building a platform for innovation, collaboration and competition.*
