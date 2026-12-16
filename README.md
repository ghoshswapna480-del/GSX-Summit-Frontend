![GSX Student Chapter — Summit Frontend. Design, code and collaboration.](assets/summit.png)

# GSX Student Chapter · Frontend resource hub

Welcome to **GSX Innovation Summit 2027**, backed by GirlScript Foundation.

**Use a coding agent such as Codex or Claude Code for frontend tasks.** You describe what a visitor should be able to do. The agent writes the code and runs checks. You try the result, request fixes and decide what’s ready for review.

| Section | Jump to |
| --- | --- |
| [1. Basic](#1-basic) | [Git and GitHub](#git-and-github) · [Claude Code access](#claude-code-access) · [First prompt](#start-with-a-coding-agent) · [Roadmap](#learning-roadmap) · [UI and UX](#ui-and-ux-design) · [Practice card](#practice-card) · [DeepSeek](#optional-practice-with-local-deepseek) |
| [2. Our Project Requirements](#2-our-project-requirements) | [Project files](#project-reference-files) · [Frontend](#frontend-development) · [Fonts](#font-library) · [Pairings](#font-pairings) · [GSX colours](#gsx-official-palette) · [Chapter colours](#gsx-student-chapter-palette) · [Review checklist](#review-checklist) |

## 1. Basic

### Git and GitHub

**Watch the Git and GitHub tutorial first.**

[![Watch CodeWithHarry’s beginner Git and GitHub tutorial in Hindi](https://i.ytimg.com/vi/AB3J8ufDYHQ/mqdefault.jpg)](https://youtu.be/AB3J8ufDYHQ?si=XRKbbv-wQbFlIhYD)

[Complete Git and GitHub Tutorial for Beginners in Hindi · CodeWithHarry](https://youtu.be/AB3J8ufDYHQ?si=XRKbbv-wQbFlIhYD)

**Git** records snapshots called commits. A **branch** gives you a place to work independently. On **GitHub**, a pull request lets teammates review your branch before merging it.

<details>
<summary>Review the changes and prepare a pull request with your agent</summary>

Ask for a review before publishing anything.

> Show the diff (the lines that changed), including any new files. Explain each change in plain language. Compare the result with my original task. List checks that passed, failed or were skipped. Draft a pull request with steps a teammate can repeat. Don’t publish yet.

Check the preview yourself and read the [review checklist](#review-checklist). If you find a problem, describe what you expected, what happened and how to reproduce it. Ask the agent to fix it and rerun the affected checks.

When you’re satisfied, send this prompt for your assigned feature.

> Confirm the current feature branch and remote. Stage only the files I reviewed, commit them and push the feature branch. Open a draft pull request against the chapter repository’s default branch and share its URL. If you lack access, explain which step remains. Do not merge.

If you contribute through a fork, have the agent push to your fork and target the chapter repository for review.

</details>

### Claude Code access

- **Already have working Claude Code access through Anthropic?** Keep your existing setup. Skip FreeLLMAPI and [open the project in your agent](#start-with-a-coding-agent).
- **No direct Claude Code access?** Complete the [FreeLLMAPI setup with Groq](#freellmapi-setup-for-claude-code) below before starting your task. Claude Desktop will send requests to the provider you configure. Its free tier has usage limits.

### FreeLLMAPI setup for Claude Code

[![Watch ReachMora’s Claude Code for FREE tutorial on YouTube](https://i.ytimg.com/vi/UdKBjAnfPfE/mqdefault.jpg)](https://youtu.be/UdKBjAnfPfE?si=aYOJVR9GESBhnoBt)

[Claude Code for FREE · ReachMora](https://youtu.be/UdKBjAnfPfE?si=aYOJVR9GESBhnoBt)

#### Video setup with FreeLLMAPI and Groq

The video uses **Groq** (ends in **q**) and Google AI Studio. **Grok** (ends in **k**) is an xAI product. For the video walkthrough, start with Groq.

##### 1. Get a Groq key

1. Sign in to [Groq Console](https://console.groq.com/keys) and select your project.
2. Choose **Create API Key**, name it `gsx-practice` and copy it into a password manager. Check your [free plan limits](https://console.groq.com/docs/rate-limits) before starting.
3. Optionally, create a Gemini key in [Google AI Studio](https://aistudio.google.com/apikey). Check the selected project's billing and quotas first. One working provider is enough to begin.

##### 2. Connect the key to FreeLLMAPI

1. Install the [FreeLLMAPI desktop app](https://github.com/tashfeenahmed/freellmapi#desktop-app) and open its dashboard from the tray. Keep the app running.
2. Open **Keys**, select **Groq**, add your Groq key and save. If you created a Gemini key, add it separately under Google. Only enable providers you trust with your prompts and project files.
3. In the dashboard playground, choose an available Groq model and ask it to reply with “Ready”. Check which provider answered. If you reach a quota, wait for it to reset.
4. Copy the **unified API key** from the Keys page. This is the key Claude Desktop will use. Keep both keys out of chat messages, screenshots, source files and Git.

##### 3. Enable Developer Mode in Claude Desktop

1. Open [Claude Desktop](https://claude.com/download). Choose **Help → Troubleshooting → Enable Developer Mode**, then **Developer → Configure Third-Party Inference**.
2. In Setup, select **Gateway**. From the FreeLLMAPI tray, choose **Copy Claude URL** and paste it into **Gateway base URL**. The desktop default is `http://127.0.0.1:31415`. A separate server installation defaults to `http://localhost:3001`. Leave off `/v1`.
3. Choose API key authentication (`x-api-key`) and paste the **FreeLLMAPI unified key**. Click **Check again**, confirm model discovery succeeds and finish setup.
4. In the Code tab, open the checkout and ask “Which phase comes first in README.md? Read only.” Check the FreeLLMAPI dashboard to see which model handled the request. Claude model names here can be aliases for other providers.

If the gateway is unreachable, reopen FreeLLMAPI and copy its Claude URL again. For authentication errors, check that the provider key is in FreeLLMAPI and the unified key is in Claude. See the [gateway guide](https://github.com/tashfeenahmed/freellmapi/blob/main/docs/en/clients/01-agent-clients.md#claude-desktop-third-party-gateway).

<details>
<summary>Using Grok instead? Create an xAI key</summary>

1. Sign in to the [xAI Console](https://console.x.ai/) and choose your team.
2. Review billing and available credits. Groq’s free allowance does not apply to xAI.
3. Open **API Keys**, choose **Create API key**, name the key and store it privately.
4. Follow the [xAI quickstart](https://docs.x.ai/developers/quickstart) to test it. Only enter it in a client configured for xAI. The Groq field above cannot accept it.

</details>

[Continue to the first agent prompt](#start-with-a-coding-agent)

### Start with a coding agent

Open the project folder in your agent. If you don’t have a local copy, open a workspace for your projects and send this first.

> Clone https://github.com/parthdubz/GSX-Summit-Frontend.git into a new folder if it isn’t already here. If a checkout exists, verify its remote and reuse it. Show me the folder, current branch and any local changes. Leave existing work untouched.

Then open the checkout and paste this prompt. Replace the bracketed text with one assigned task, or use the [practice card](#practice-card) if you’re learning.

```text
Read the README and project instructions. Inspect the files and available scripts.
My task is [describe one change and who it helps].
Summarise what exists, what you would change and how you would test it.
Flag missing designs, content or dependencies. Don’t invent event details.
Wait for me to review the plan before editing.
```

Share approved designs and public copy with the agent. Keep credentials, private participant records and secret environment files out of prompts and screenshots.

### Learning roadmap

| Step | Ask the agent to… | Your part |
| --- | --- | --- |
| 1 · Explore | Explain the relevant files and what already works. | Confirm the task and intended audience. |
| 2 · Design | Compare two layouts on a phone. | Choose the one that makes the main action clear. |
| 3 · Build | Implement the agreed scope on a feature branch. | Review the preview and changed files. |
| 4 · Test | Run available checks and explain failures. | Try the keyboard, zoom and both themes yourself. |
| 5 · Share | Draft a pull request with evidence. | Approve the changes and request teammate review. |

### UI and UX design

[![Watch the beginner UI/UX design course by Lets Uncover](https://i.ytimg.com/vi/truRwcI7-kg/mqdefault.jpg)](https://youtu.be/truRwcI7-kg?si=G9aHUPCmOixq9o7q)

[UI/UX Design Full Course for Beginners 2025 · Lets Uncover](https://youtu.be/truRwcI7-kg?si=G9aHUPCmOixq9o7q)

Start here before choosing colours. **User experience (UX)** covers the steps someone takes to reach a goal. **User interface (UI)** covers the controls, text and layout they use along the way.

Ask the agent for two wireframes (simple layout sketches), one with the session title first and one with the date first. Ask a friend, “Can you attend this session after class?” Watch where they look first. Use their answer to decide what needs more emphasis.

### Practice card

This exercise works even while the repository contains only documentation and assets. Give the agent this prompt in a separate practice workspace.

```text
Create a standalone index.html for a fictional workshop in this practice folder.
Label it “Practice only”. Include a long title, a sample time and a link
to registration instructions on the same page. Do not collect information.
Use semantic HTML, responsive CSS, light and dark colours from the chapter
table I attached, and a visible keyboard focus outline.
Preview at 360px and 1280px if possible. Tell me how to open the file,
what you actually tested and how HTML and CSS each contribute.
Keep this demo out of the Summit repository.
```

Attach the [chapter palette](#gsx-student-chapter-palette) to the prompt. Open the preview and press Tab, then Enter. Can you find the link and reach the instructions? If the title gets cut off, send a specific follow-up.

> At 360px the title covers the time. Reproduce the overlap, fix the layout without shortening the title, then check both widths again. Show me what changed.

### Optional practice with local DeepSeek

<details>
<summary>Explore the Ollama API after completing your project setup</summary>


**Want to practise without paying per request?** Run a model on your computer with Ollama. Claude Code provides the coding interface, and the local model generates the answers. This setup uses your computer’s memory and processing power. It doesn’t include free access to Anthropic’s hosted Claude models. [DeepSeek’s hosted API](https://api-docs.deepseek.com/quick_start/pricing/) also bills by usage.

#### Run DeepSeek locally

1. [Install Ollama](https://ollama.com/download) and open it. On Windows, open PowerShell after installation.
2. Download [DeepSeek R1 7B](https://ollama.com/library/deepseek-r1:7b) with the command below. Allow several GB for the download.

```sh
ollama pull deepseek-r1:7b
```

3. Test the [local API](https://docs.ollama.com/api/generate) in PowerShell. No API key is required.

```powershell
$body = @{
    model = 'deepseek-r1:7b'
    prompt = 'Explain keyboard focus in one sentence.'
    stream = $false
} | ConvertTo-Json

$result = Invoke-RestMethod -Method Post -Uri 'http://localhost:11434/api/generate' -ContentType 'application/json' -Body $body
$result.response
```

A text answer confirms the local API works. If the connection fails, start Ollama and retry. If the model is missing, check `ollama list` and compare the name with the one in the request. Keep this endpoint on your own machine.

#### Connect Claude Code

Install [Claude Code](https://code.claude.com/docs/en/setup), open a terminal in the project folder and run the [Ollama launcher](https://docs.ollama.com/integrations/claude-code).

```sh
ollama launch claude --model deepseek-r1:7b
```

Confirm the selected model is local. Try this read-only task first.

> Read README.md and tell me which Summit phase comes first. Quote the heading where you found it. Leave all files unchanged.

Check that the agent actually reads the file. A successful chat response alone doesn’t confirm tool support. If file access fails, run `ollama launch claude` and select a local model with tool support. Ollama recommends a context window of at least 64K tokens for coding, which can require substantial memory. If your machine struggles, use the local API for short questions and a working agent for repository edits.


</details>

## 2. Our Project Requirements

Before asking your agent to edit files, share the frontend brief and the relevant design references. Keep the first release focused on the public website.

### Project reference files

| File | When to use it |
| --- | --- |
| [Frontend brief](docs/frontend-info.md) | Give your agent the scope, planned stack and release targets before it proposes changes. |
| [Student Chapter palette · PDF](docs/gsx-student-chapter-palette.pdf) | Review light and dark colours side by side with your design. |
| [Interactive palette · HTML](docs/gsx-theme-palette1.4.html) | Download the file and open it in a browser to switch themes and inspect component states. |

### Frontend development

**Phase 1 is the priority.** Build the public site first. Keep event content configurable so the participant platform and competition tools can use the same application later.

| Phase | Planned experience |
| --- | --- |
| 1 · Public website | Landing page, Summit and GirlScript introductions, Promptathon rounds, timeline, speakers, rewards, registration guidance, FAQs and contact details. |
| 2 · Participants | Google sign-in, profiles, solo and duo registration, invitations, review, submission, dashboard and learning resources. |
| 3 · Competition | Round briefs, submissions, evaluation, qualification, leaderboards, results, Grand Finale and admin controls. |

#### Implement an assigned feature

Once the application exists and you’ve reviewed the plan, continue in the project checkout.

```text
Create a feature branch for the agreed task. Reuse existing components,
theme roles and project conventions. Keep event copy configurable.
If the app is missing, stop and report what needs scaffolding.
Limit edits to this task. Test mobile and desktop in both themes.
Run the available lint, type, build and relevant browser checks.
Show the changed files, preview instructions, test results and gaps.
Leave the changes uncommitted for my review.
```

![A tiny CSS change sends the Register button sliding across the page.](assets/tiny-css-change.gif)

#### Planned technology stack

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
| Git and GitHub | Version control and code review |

Prefer CSS and Tailwind transitions for simple animations. GSAP should only be introduced when genuinely necessary.

<details>
<summary>Set up the app and explore the proposed folders</summary>

**This checkout contains documentation and assets.** The npm commands below need a package.json with the planned scripts. Until the app is added, use the practice card above.

##### Prerequisites

Start with these tools.

- Node.js (LTS recommended).
- npm.
- Git.
- A code editor such as Visual Studio Code.

##### Agent setup prompt

> Inspect the lockfile, package manager and package.json scripts. Check that the required tools are installed. If this is an npm project, use npm ci with a matching lockfile or npm install if there is no lockfile. Start the development server with npm run dev if defined. Share the actual preview URL and explain any errors. Avoid unrelated dependency updates.

The commands below are a reference for reading the agent’s output.

##### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run lint checks |

Additional scripts may be introduced as the project develops.

---

#### Suggested Project Structure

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

Keep shared controls in `ui` and page sections in `sections` as the application grows.

</details>

<details>
<summary>Design, accessibility and performance guidelines</summary>

The actual GirlScript logo is the primary branding reference.

The approved colour-scheme PDF is the definitive reference for the website's visual palette. It contains both the light and dark themes.

##### Design Principles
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

##### Animations
Keep animations simple and purposeful.

Examples:
- Subtle fade-in effects.
- Simple hero animations.
- Button and card hover effects.
- Smooth section transitions.
- Basic interaction feedback.

Avoid complicated 3D effects, excessive scroll-triggered animations and unnecessary visual effects. Respect reduced-motion preferences.

##### Code Quality
- Use TypeScript throughout the application.
- Prefer reusable components.
- Keep components focused and maintainable.
- Avoid unnecessary code duplication.
- Separate content and configuration from UI components.
- Use meaningful variable and component names.
- Keep dependencies to a minimum.

##### Responsive Design

The website must work across desktop, laptop, tablet and mobile devices. Mobile layouts should be designed alongside desktop layouts rather than treated as an afterthought.

##### Accessibility

Target WCAG 2.2 AA.

Requirements include:
- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Readable typography.
- Sufficient colour contrast.
- Appropriate image alternatives.
- Reduced-motion support.

##### Performance
- Optimize images and fonts.
- Lazy-load noncritical assets.
- Avoid unnecessary client-side JavaScript.
- Prevent layout shifts.
- Test on representative mobile devices.
- Keep animations performant.

</details>

<details>
<summary>Future phases · registration, rounds and results</summary>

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

#### Competition Structure

The Promptathon is planned in three rounds.

| Round | Format |
|---|---|
| Round 1 | Remote |
| Round 2 | Remote |
| Round 3 | In person |

Each round has its own settings.
- A separate problem statement.
- Its own scoring system.
- Its own leaderboard.
- Configurable qualification criteria.

The number of qualifying teams should be controlled through the backend.

---

#### Leaderboards & Content

##### Leaderboards
- Separate leaderboard for each round.
- Backend-controlled unlocking.
- Optional round-specific reveal videos.
- First-visit video behaviour.
- Persistent viewing status.
- Top-three podium presentation.
- Logged-in participant's own team ranking.

##### Content Hub

The resource page can include these materials.
- Tutorials.
- Faculty and industry specialist videos.
- Chief Guest videos.
- Problem statement explanations.
- Announcements.
- Round-specific instructions.
- Leaderboard reveal videos.

Videos should use streaming or embedded playback without providing direct download access.

</details>

### Font library

Each image shows the same sample in the actual typeface. Select a family name to try your own text on Google Fonts.

| Family and specimen | Where it works |
| --- | --- |
| [Lato](https://fonts.google.com/specimen/Lato?preview.script=Latn)<br>![Lato sample](assets/type/lato.png) | Open, friendly sans serif. Use for schedules, labels and buttons. |
| [Montserrat Alternates](https://fonts.google.com/specimen/Montserrat+Alternates)<br>![Montserrat Alternates sample](assets/type/montserrat.png) | Geometric sans serif with distinctive letters. Try short section headings. |
| [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)<br>![Playfair Display sample](assets/type/playfair.png) | Strong contrast between thick and thin strokes. Give speaker names room at large sizes. |
| [Lora](https://fonts.google.com/specimen/Lora)<br>![Lora sample](assets/type/lora.png) | Serif with flowing curves. Try longer speaker bios and recaps. |
| [Cinzel](https://fonts.google.com/specimen/Cinzel?preview.script=Latn)<br>![Cinzel sample](assets/type/cinzel.png) | Formal, inscription-like capitals. Reserve for award titles. |
| [Edu VIC WA NT Hand](https://fonts.google.com/specimen/Edu+VIC+WA+NT+Hand?preview.script=Latn)<br>![Edu VIC WA NT Hand sample](assets/type/edu.png) | Sloping handwriting. Use for a short annotation beside a sketch. |
| [Indie Flower](https://fonts.google.com/specimen/Indie+Flower?preview.script=Latn)<br>![Indie Flower sample](assets/type/indie.png) | Loose, rounded handwriting. Try a playful caption on a workshop poster. |

### Font pairings

| Project | Heading or accent | Supporting text |
| --- | --- | --- |
| Session card | Montserrat Alternates | Lato keeps times and actions easy to scan. |
| Speaker profile | Playfair Display | Lora gives the biography a softer rhythm. |
| Award announcement | Cinzel | Lato balances the formal title. |
| Workshop notes | Edu VIC WA NT Hand or Indie Flower | Lato keeps instructions clear. |

Test the longest real title on a phone before settling on a pairing. A single family with two weights can also give a small card enough hierarchy.

### GSX official palette

The Student Chapter palette identifies **GirlScript orange** ![#E64C25 swatch](assets/palette/e64c25.png) `#E64C25` as the colour sampled from the GirlScript logo. Use the approved logo artwork as the brand reference. Both supplied files document the chapter theme, so a separate official GSX colour set is unconfirmed.

### GSX Student Chapter palette

The chapter PDF and its HTML source (`gsx-theme-palette1.4.html`) describe one theme with light and dark modes. Each **role** names a job a colour does. Use `--gsx-primary` for Register and `--gsx-secondary` for Add to calendar. The theme selects the shade for you.

| Role | Light | Dark |
| --- | --- | --- |
| background | ![#F9EBDF swatch](assets/palette/f9ebdf.png) `#F9EBDF` | ![#160901 swatch](assets/palette/160901.png) `#160901` |
| card | ![#FFF6EF swatch](assets/palette/fff6ef.png) `#FFF6EF` | ![#24170C swatch](assets/palette/24170c.png) `#24170C` |
| primary | ![#D63909 swatch](assets/palette/d63909.png) `#D63909` | ![#F87B5C swatch](assets/palette/f87b5c.png) `#F87B5C` |
| primary-hover | ![#B12A00 swatch](assets/palette/b12a00.png) `#B12A00` | ![#FFAC97 swatch](assets/palette/ffac97.png) `#FFAC97` |
| primary-active | ![#8C1F00 swatch](assets/palette/8c1f00.png) `#8C1F00` | ![#FFCEC1 swatch](assets/palette/ffcec1.png) `#FFCEC1` |
| secondary | ![#EBDBCD swatch](assets/palette/ebdbcd.png) `#EBDBCD` | ![#24170C swatch](assets/palette/24170c.png) `#24170C` |
| accent | ![#F4D4B9 swatch](assets/palette/f4d4b9.png) `#F4D4B9` | ![#EFB788 swatch](assets/palette/efb788.png) `#EFB788` |
| success | ![#007835 swatch](assets/palette/007835.png) `#007835` | ![#66BA7A swatch](assets/palette/66ba7a.png) `#66BA7A` |
| warning | ![#E8BC78 swatch](assets/palette/e8bc78.png) `#E8BC78` | ![#D79700 swatch](assets/palette/d79700.png) `#D79700` |
| destructive | ![#AE2945 swatch](assets/palette/ae2945.png) `#AE2945` | ![#D23857 swatch](assets/palette/d23857.png) `#D23857` |
| info | ![#0066AC swatch](assets/palette/0066ac.png) `#0066AC` | ![#60ABEF swatch](assets/palette/60abef.png) `#60ABEF` |
| ring | ![#D63909 swatch](assets/palette/d63909.png) `#D63909` | ![#F4D4B9 swatch](assets/palette/f4d4b9.png) `#F4D4B9` |

Use **background** for the page and **card** for a session panel. Reserve **accent** for highlights. Use **ring** for keyboard focus, with space between the outline and the control.

Pair each status with a label. Try **success** for Confirmed, **warning** for Waitlist and **info** for a schedule update. Use **destructive** for actions such as Cancel RSVP. Check the text against its actual background in each state.

<details>
<summary>More surfaces, borders and interaction states</summary>

A hover colour appears under the pointer. An active colour appears while a control is pressed. Use the input colour for field outlines and the rule colours for dividers.

| Role | Light | Dark |
| --- | --- | --- |
| popover | ![#FFFFFF swatch](assets/palette/ffffff.png) `#FFFFFF` | ![#362B22 swatch](assets/palette/362b22.png) `#362B22` |
| surface-raised | ![#FFFFFF swatch](assets/palette/ffffff.png) `#FFFFFF` | ![#362B22 swatch](assets/palette/362b22.png) `#362B22` |
| surface-sunken | ![#EBDBCD swatch](assets/palette/ebdbcd.png) `#EBDBCD` | ![#0D0702 swatch](assets/palette/0d0702.png) `#0D0702` |
| muted | ![#EBDBCD swatch](assets/palette/ebdbcd.png) `#EBDBCD` | ![#24170C swatch](assets/palette/24170c.png) `#24170C` |
| disabled-surface | ![#EBDBCD swatch](assets/palette/ebdbcd.png) `#EBDBCD` | ![#362B22 swatch](assets/palette/362b22.png) `#362B22` |
| primary-subtle | ![#FFE7E0 swatch](assets/palette/ffe7e0.png) `#FFE7E0` | ![#460C01 swatch](assets/palette/460c01.png) `#460C01` |
| secondary-hover | ![#D3C6BB swatch](assets/palette/d3c6bb.png) `#D3C6BB` | ![#362B22 swatch](assets/palette/362b22.png) `#362B22` |
| secondary-active | ![#B0A7A0 swatch](assets/palette/b0a7a0.png) `#B0A7A0` | ![#4F463F swatch](assets/palette/4f463f.png) `#4F463F` |
| accent-hover | ![#EFB788 swatch](assets/palette/efb788.png) `#EFB788` | ![#F4D4B9 swatch](assets/palette/f4d4b9.png) `#F4D4B9` |
| accent-active | ![#E18F3F swatch](assets/palette/e18f3f.png) `#E18F3F` | ![#FAE9DC swatch](assets/palette/fae9dc.png) `#FAE9DC` |
| destructive-hover | ![#891E35 swatch](assets/palette/891e35.png) `#891E35` | ![#AE2945 swatch](assets/palette/ae2945.png) `#AE2945` |
| destructive-active | ![#651526 swatch](assets/palette/651526.png) `#651526` | ![#891E35 swatch](assets/palette/891e35.png) `#891E35` |
| success-hover | ![#005E27 swatch](assets/palette/005e27.png) `#005E27` | ![#9ED4A8 swatch](assets/palette/9ed4a8.png) `#9ED4A8` |
| success-active | ![#02441C swatch](assets/palette/02441c.png) `#02441C` | ![#C6E4CB swatch](assets/palette/c6e4cb.png) `#C6E4CB` |
| warning-hover | ![#D79700 swatch](assets/palette/d79700.png) `#D79700` | ![#E8BC78 swatch](assets/palette/e8bc78.png) `#E8BC78` |
| warning-active | ![#F0D7B1 swatch](assets/palette/f0d7b1.png) `#F0D7B1` | ![#F0D7B1 swatch](assets/palette/f0d7b1.png) `#F0D7B1` |
| info-hover | ![#005087 swatch](assets/palette/005087.png) `#005087` | ![#9AC9F7 swatch](assets/palette/9ac9f7.png) `#9AC9F7` |
| info-active | ![#003A65 swatch](assets/palette/003a65.png) `#003A65` | ![#C3DEF9 swatch](assets/palette/c3def9.png) `#C3DEF9` |
| border | ![#D3C6BB swatch](assets/palette/d3c6bb.png) `#D3C6BB` | ![#362B22 swatch](assets/palette/362b22.png) `#362B22` |
| border-strong | ![#6F6761 swatch](assets/palette/6f6761.png) `#6F6761` | ![#8B8580 swatch](assets/palette/8b8580.png) `#8B8580` |
| input | ![#6F6761 swatch](assets/palette/6f6761.png) `#6F6761` | ![#8B8580 swatch](assets/palette/8b8580.png) `#8B8580` |
| rule | ![#24170C swatch](assets/palette/24170c.png) `#24170C` | ![#FFF6EF swatch](assets/palette/fff6ef.png) `#FFF6EF` |
| rule-quiet | ![#D3C6BB swatch](assets/palette/d3c6bb.png) `#D3C6BB` | ![#4F463F swatch](assets/palette/4f463f.png) `#4F463F` |

</details>

<details>
<summary>Chart colours in series order</summary>

Keep the sequence orange, teal, gold, green and violet. Label each series directly so readers can distinguish gold from green without relying on colour.

| Role | Light | Dark |
| --- | --- | --- |
| chart-1 | ![#E64C25 swatch](assets/palette/e64c25.png) `#E64C25` | ![#FD623C swatch](assets/palette/fd623c.png) `#FD623C` |
| chart-2 | ![#0098B3 swatch](assets/palette/0098b3.png) `#0098B3` | ![#00AECB swatch](assets/palette/00aecb.png) `#00AECB` |
| chart-3 | ![#B37D00 swatch](assets/palette/b37d00.png) `#B37D00` | ![#CA8F12 swatch](assets/palette/ca8f12.png) `#CA8F12` |
| chart-4 | ![#36A057 swatch](assets/palette/36a057.png) `#36A057` | ![#4DB469 swatch](assets/palette/4db469.png) `#4DB469` |
| chart-5 | ![#986ED9 swatch](assets/palette/986ed9.png) `#986ED9` | ![#AB81EF swatch](assets/palette/ab81ef.png) `#AB81EF` |

</details>

### Review checklist

- [ ] Read the page without images. Can you still identify the session and next step?
- [ ] Check text contrast in light and dark modes. Pair colour cues with words such as “Sold out”.
- [ ] Tab through every control. Keep focus visible and check that Enter follows links.
- [ ] Try a narrow viewport and 200% zoom. Look for clipped titles and overlapping buttons.
- [ ] Check destinations, dates and time zones. Remove sample details before publishing.
- [ ] Review the staged diff for unrelated files, private data and credentials.

#### Before merging application changes

Use a focused branch such as `feature/hero-section` or `fix/navbar-responsive`. Test locally, run lint and type checks, build for production and get a review before merging. Keep the main branch deployable. Exclude secrets, private environment files and participant data.

Check interactions and page quality with these tools.

- **Playwright:** Browser and interaction testing.
- **Lighthouse:** Performance and accessibility checks.

Measure these release targets on the production build.

| Metric | Target |
|---|---|
| Lighthouse Performance | 95+ |
| Largest Contentful Paint | ≤ 2.5 seconds |
| Cumulative Layout Shift | ≤ 0.1 |
| Interaction to Next Paint | ≤ 200 ms |
| Accessibility | WCAG 2.2 AA |



Test across different browsers, screen sizes and representative devices.

<details>
<summary>Team responsibilities and approvals</summary>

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

#### Important Notes

- Do not invent event dates, speakers, rewards or other public information.
- Use only approved branding and media assets.
- Keep event information configurable wherever possible.
- Get approval for significant design or functional deviations.
- Do not expose private participant information.
- Keep the codebase ready for future development phases.

</details>

### Your first contribution

Start with the [practice card](#practice-card). Once you can explain why it works, give your agent one assigned task and use the same review process.

[Back to the roadmap](#learning-roadmap)
