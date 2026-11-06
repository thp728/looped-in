# Greenfield initialization research

Researched: 2026-11-03
Status: evidence for grilling question Q8; recommendations are not accepted decisions.

## Finding

The reviewed workflows distinguish installing the workflow, initializing its project context, deciding what to build, and generating application code. They do not establish a universal initialization sequence. The strongest fit here is a small workflow setup before discovery, followed by application scaffolding once the first useful behavior and necessary technology choices are approved. This is an inference from the sources below, adapted to the user's preference for issue-based specs and minimal repository documentation.

## What established approaches do

| Approach | Initialization and subsequent work | Useful lesson for this workflow |
|---|---|---|
| GitHub Spec Kit | Install the CLI and initialize an agent integration in a project directory. Its development flow then establishes project principles, specifies the desired behavior, chooses the technical approach, creates tasks, and implements. It also offers idea assessment without source code. | Installing workflow support does not require choosing the application stack. Discovery can precede implementation planning. [Official README](https://github.com/github/spec-kit#spec-driven-development) |
| OpenSpec | Its quickstart explicitly supports an empty project without a selected stack or complete architecture. Initialize in a folder, explore options, choose the first behavior, propose it, review the plan, and apply it. | Decide enough for the first change; leave unrelated architecture questions open. Its repository spec folders are a storage choice, not something this loop must copy. [Official quickstart](https://openspec.dev/docs/quickstart) |
| Matt Pocock's skills | Per-repository setup configures the tracker, optional triage labels, and domain-document conventions after inspecting what exists. A GitHub tracker needs a reachable repository. The main flow then interviews, prototypes where necessary, specifies, splits work, and implements. `to-spec` publishes the specification to the issue tracker. | Project setup can be small and tracker-oriented. Parent-issue specs fit this approach directly. A large, uncertain project has a separate decision-mapping route. [Setup skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md), [flow router](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md), [spec skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md) |
| Next.js starter | `create-next-app` generates a selected framework's application from its default template or an example. Options cover TypeScript, linting, styling, package manager, Git initialization, and agent guidance. | A framework starter solves application scaffolding after a framework choice. It does not decide the product, tracker, review policy, or complete CI/release process. [Official CLI reference](https://nextjs.org/docs/app/api-reference/cli/create-next-app) |
| Vercel AI SDK quickstart | The Next.js tutorial creates the app, installs AI dependencies, configures provider credentials, and adds a streaming chat behavior. | Once the stack is chosen, follow a maintained starter toward a small runnable behavior. A tutorial demonstration is not evidence that the eventual product meets its quality, cost, or operational requirements. [Official quickstart](https://ai-sdk.dev/docs/getting-started/nextjs-app-router) |

## Recommended sequence

This is a proposal for the personal-device workflow, not a claim that the sources prescribe it.

1. **Install the workflow package on the personal device.** Install shared skills and provider adapters once. Keep this separate from initializing each project. Do not inspect or copy credentials from the current device.
2. **Initialize the project's workflow context.** Detect an existing project or empty directory, establish the project identity and tracker, and record only the settings agents need to operate consistently. If GitHub Issues are the required tracker, create or connect the repository before publishing issues. No application framework is required yet.
3. **Open a discovery issue.** Capture the problem, intended user, success criteria, constraints, and unresolved decisions. It can be an ordinary issue; no mandatory epic or placeholder spec hierarchy is needed. Stop here if the idea is rejected.
4. **Choose the first useful behavior.** Research substantive alternatives, prototype uncertainties, and obtain the user's product, UX, and technical decisions needed for this behavior. Put the resulting spec in its parent issue. Avoid choosing the entire future architecture up front.
5. **Create a bootstrap implementation issue.** Use the selected framework's maintained starter, configure the agreed checks and CI, and establish a reproducible local run. Include only infrastructure justified by the first behavior. Preview deployment can be included if the user wants deployment risk tested immediately; production deployment remains a separate decision.
6. **Verify and continue through the normal loop.** Demonstrate the baseline, record what passed and what remains missing, and start the first feature issue only when the user invokes that step. A scaffold is not a completed feature or a released product.

The first two steps concern tooling and project enrollment. Discovery and application setup remain ordinary visible workflow steps. One user-facing initialization command could orchestrate the preparation and stop at the next unanswered decision; it should not silently turn into a full build.

## Choices still needing an answer

- Must an idea have its own GitHub repository immediately, or can early discovery live in an existing personal ideas repository until the user chooses to build?
- Should project initialization only configure the workflow, or also open the discovery issue and guide the user to the next step?
- Should the initial bootstrap prove only local build/checks, or also a preview deployment?
- What minimum repository configuration is acceptable? Issue-based specifications still require agents to discover the tracker and local commands reliably.

## Tradeoffs and boundaries

- **Scaffold immediately:** useful when the stack is already decided or the task is explicitly a throwaway experiment. Otherwise the starter's defaults can become accidental architecture decisions.
- **Design everything first:** avoids some rework but can delay useful evidence. Decide consequential boundaries early and defer details unrelated to the first behavior.
- **Minimal files plus issue specs:** matches the user's preference and Matt's tracker-oriented flow. It requires network access for full context and a defined way to identify the approved spec when an issue changes.
- **Starter configuration:** inspect generated files before adding workflow configuration. Starters may already include agent guidance, linting, and Git setup. Avoid duplicate or contradictory instructions.
- **No AFK development:** every step has an observable result and a stop condition. None of the research changes the user's unattended-work boundary.

Related: [working flow](flow.md), [original research](solo-dev-loop-research-2026.md).
