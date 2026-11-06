# Hello Interview LLD research for solo issue implementation

Reviewed: 2026-11-03
Status: research and recommendation for unresolved Q85. Not an adopted workflow or authorization to implement.

## Recommendation

Use LLD to make the selected issue implementable: establish who owns the work and state, which rules must hold, what crosses each boundary, and how the important operations succeed or fail. Scale detail to uncertainty and consequence. The output belongs in the already agreed implementation-plan section of the issue.

Hello Interview provides useful reasoning techniques, but its subject is an interview about a bounded object model. It favors composition and practical state modeling over elaborate inheritance. Its scope is not a complete product delivery process. [Introduction](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/introduction)

Local context comes from the PARA documents [issue design](step-07-design-task.md) and [system design](step-05-design-system.md), plus the research brief. The wiki index had no relevant lifecycle entry. The adaptations below preserve the settled product, UX, HLD, ownership, critique, and storage decisions. Q85 remains open; execution and approval mechanics remain deferred under Q18.

## What the public guide contributes

- The delivery sequence moves through requirements, entities and relationships, class design, implementation, and possible extensions. It derives state and operations from requirements, identifies the coordinating object, and checks behavior with a concrete trace. Simple notation is sufficient. For this lifecycle, reuse approved requirements and translate the class-design stage into the affected code's actual modules and contracts. [Delivery framework](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery)
- Simplicity and present requirements constrain abstraction. Similar-looking code need not share an abstraction when its meaning differs. Separating concerns enables independent tests; passing dependencies makes external effects replaceable in tests. These are useful review questions, not a requirement to enumerate SOLID principles in every plan. [Design principles](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/design-principles)
- Encapsulation gives state an owner and controls mutation. Abstraction exposes the operations callers need. Composition separates changing behavior without an inheritance tree. The OOP chapter also acknowledges that polymorphism can obscure execution flow. Our adaptation permits functions, records, modules, and framework components wherever they express these boundaries more clearly. [OOP concepts](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/oop-concepts)
- Patterns describe useful arrangements after a need appears: Strategy for interchangeable behavior, Observer for notifications, a coordinator for a simple entry point, and state modeling for lifecycle rules. The guide cautions against forcing patterns and hidden singleton dependencies. Its class-per-state example does not make that representation mandatory for our workflow. [Design patterns](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/patterns)

An important tension in the material: some OOP advice treats type-based branches as a cue for polymorphism, while the principles page explicitly accepts a simple conditional. Our recommendation is to choose by actual variation, readability, and testability. Do not convert every branch into an interface. Likewise, an interview's exclusions and time budget cannot decide a production issue's scope.

## Worked examples worth transferring

These are source observations, followed by proposed applications. The public solutions were read as design examples, not executed or certified as production code.

- **Connect Four.** Game owns lifecycle and turn rules; Board owns placement and geometry; Player can remain data. An enum reduces contradictory boolean combinations, but a separate nullable winner still needs consistency checks. The walkthrough validates before mutation and traces termination. Proposed application: give each issue's rules a clear owner, model meaningful states explicitly, and test rejected transitions without accidental state changes. [Connect Four](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/connect-four)
- **Amazon Locker.** Token expiry and physical occupancy are different facts. Expiry does not remove the package. A simple occupancy scan avoids maintaining a second availability index for a small locker. The article explicitly simplifies physical confirmation, then discusses reservation and confirmation as an extension. Proposed application: distinguish permission, operation status, and actual effects; identify where an acknowledgement is insufficient evidence of completion. Its two-step workflow should not be imported as a general distributed transaction protocol. [Amazon Locker](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/amazon-locker)
- **Elevator.** Dispatch belongs to the controller, movement to each elevator. A request includes direction when a floor number loses required information. A deterministic tick and tie-breaking rule make scenarios reproducible. Similar method arguments do not justify a shared interface when responsibilities differ. Proposed application: retain data needed by decisions, separate coordination from local rules, and expose controllable time or ordering where it aids tests. This is a simulation, not a hardware-control specification. [Elevator](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/elevator)

The previews also give useful requirement examples, without revealing their solutions: Parking Lot specifies full-capacity and reused-ticket errors; File System specifies path and operation boundaries; Movie Ticket Booking requires a single winner for competing bookings; Logging separates formatting from destinations; Rate Limiter returns quota and retry information; Inventory rejects negative stock and delegates alert delivery. Exact coverage and links follow below. No hidden implementation is inferred from a heading.

## Conditional concurrency design

The public introduction separates three failure types: corrupted shared state, work handoff or ordering, and insufficient resources. Its setting is primarily threads within one process, with a language reference including C# and Python. That is a useful diagnostic framework, not a prescription to add locking to every issue. [Concurrency introduction](https://www.hellointerview.com/learn/low-level-design/concurrency/intro)

The deeper chapters are previews:

- Correctness illustrates a gap between checking availability and claiming it. Its public overview names coarse and fine locks, atomic variables, and confinement, and distinguishes single-variable changes from multi-field rules. The detailed solutions are gated. [Correctness preview](https://www.hellointerview.com/learn/low-level-design/concurrency/correctness)
- Coordination shows why busy waiting, sleep polling, and an unbounded backlog cause trouble. It identifies efficient waiting, backpressure, and safe handoff; implementation details are gated. [Coordination preview](https://www.hellointerview.com/learn/low-level-design/concurrency/coordination)
- Scarcity illustrates an exhausted connection pool and resources that never return. The preview distinguishes limiting permission to run from lending actual reusable objects. Detailed semaphore and pool guidance is gated. [Scarcity preview](https://www.hellointerview.com/learn/low-level-design/concurrency/scarcity)

Our proposed issue-level check is:

1. Can overlapping requests, async operations, retries, workers, or stale UI responses touch the same state? Identify the invariant, meaning the condition that must always remain true.
2. Does work wait for another operation, require ordering, or leave the request path? Define ownership, completion, cancellation, and failure handling.
3. Is capacity limited, such as connections, queued work, provider calls, or memory? Define the limit, behavior at capacity, and release on failure or cancellation.

If relevant, record the smallest correct mechanism at the actual state boundary. For persisted data, inspect database constraints and transaction or conditional-update behavior. A lock confined to one process cannot coordinate separate processes. For an async UI, reason about stale responses and cancellation rather than adding thread locks. For background work, distinguish concurrency limits from requests-per-time limits. These are our production adaptations, not claims to have read the premium solutions.

Do not copy the guide's threading examples into a framework blindly. Verify the selected runtime, deployment model, and library contracts when implementing an issue. Shared state can require protection even when the initial interview example defers concurrency.

## Proposed proportional LLD outline

Maintain one plan section on the issue. Link authoritative material and record only new implementation detail. This outline is our proposed answer to Q85, not Hello Interview's template.

1. **Scope and affected code.** Link acceptance criteria, UX, HLD, ADRs, relevant code and tests. Identify the behavior being changed, current implementation, affected layers, and unresolved assumptions.
2. **Responsibilities and state.** Name the coordinating entry point and the owner of each rule and mutable fact. Record relevant states, transitions, invariants, and data or schema changes.
3. **Contracts and flow.** Specify changed inputs, outputs, errors, dependencies, and side effects. Trace the important operation across affected boundaries. Detail failure, retry, cancellation, or concurrency only where applicable.
4. **Implementation and verification.** List a sensible change order and behavior checks tied to acceptance criteria and failure risks. Identify test dependencies and any migration or compatibility checks needed.
5. **Decisions and critique.** Surface substantive choices for the user. Keep routine choices agent-owned. For substantial or uncertain work, apply the already accepted fresh critique against the issue and actual code, resolving blocking findings in this same plan.

Use short method signatures, a transition table, or focused pseudocode only when prose leaves an important ambiguity. A diagram is optional. Do not prewrite every helper or prescribe every file before inspecting the repository. Useful boundaries may already exist.

Suggested depth:

- A small, understood change needs a few bullets naming the affected code, behavior, and check. Omit sections that add no information.
- A normal feature needs enough detail to explain its contracts, state changes, main flow, relevant failure behavior, and tests across the full slice.
- A substantial or uncertain change needs deeper treatment of its specific risks, such as a state-transition table, external-effect recovery, a transactional invariant, or a focused feasibility investigation. It does not need uniformly longer documentation.

The proposed stopping rule is practical: someone familiar with the repository can explain where the behavior belongs, trace its important outcomes, identify what could violate its rules, and say how it will be checked. Substantive uncertainties remain visible for the user's decision. This rule does not establish a new approval gate or authorize moving from planning to coding.

New functionality covers the necessary full-stack slice. Existing changes cover affected layers only. Preserve fresh stack evaluation at project design; issue LLD uses that project's chosen stack. Lasting architecture changes belong in concise repository ADRs linked from the issue. Capture unrelated bugs and ideas as separate work rather than expanding the implementation.

## Applying it across stacks

These are our design prompts, not framework guidance claimed from Hello Interview. They select no default stack or architecture.

- **.NET:** identify the endpoint or handler, business-rule owner, persistence boundary, and external dependencies. Use classes and interfaces where the project benefits; do not automatically add repository, mediator, or strategy layers.
- **FastAPI:** distinguish transport validation and response contracts from workflow logic and database or provider effects. A function or small module may be enough. Check dependency lifetime and async behavior against the actual application.
- **Next.js:** identify client/server responsibility, authoritative data, mutation contracts, and how the UI receives updated state. Resolve relevant loading, failure, and stale-response behavior using the approved UX.
- **Angular:** identify component, service, and state ownership; trace a user action through the API response and displayed result. Keep domain rules out of duplicated component logic and handle ordering where multiple requests can overlap.
- **AI applications:** distinguish model suggestions from deterministic validation and authorized tool actions. Detail the affected prompt/context inputs, output contract, run state, tools, and external effects. When relevant, include cancellation, duplicate execution, malformed model output, provider failure, cost limits, and quality evaluations.

For example, an AI-assisted edit issue might need a flow from proposal to validation to authorized application. Its invariant could be that a proposal based on an old document version cannot silently overwrite newer work. The plan would identify the version check, write boundary, displayed conflict behavior, and a test where the document changes before application. Those are proposed application details, not an example from the guide.

For testability, make meaningful dependencies controllable: time for expiry, external clients for failures, and execution order for races. Use focused rule tests, boundary or integration tests, and a user-flow check where warranted. Model-output quality needs task-specific evaluation as well as deterministic contract checks. A walkthrough is useful during design but is not evidence that integration or concurrency behavior has passed a test. Avoid tests that merely repeat private implementation details.

## Page coverage and access limits

All 18 requested pages were opened through ordinary public web access. Nine exposed article bodies; nine exposed previews with premium purchase prompts and mostly empty later sections. Public means the readable article text, not every video, interactive exercise, or language-tab implementation. Those media were not exercised; code was not run. Access can change after this review. No login, subscription, hidden payload extraction, or alternate access path was used.

| Page | Public coverage observed |
|---|---|
| [Introduction](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/introduction) | Article body; interview scope and assessment. |
| [Delivery framework](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery) | Article body; sequence, ownership, interfaces, walkthrough, extensions. |
| [Design principles](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/design-principles) | Article body; simplicity, concerns, SOLID, testability. |
| [OOP concepts](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/oop-concepts) | Article body; encapsulation, abstraction, polymorphism, inheritance. |
| [Patterns](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/patterns) | Article body; examples and cautions against forced patterns. |
| [Concurrency introduction](https://www.hellointerview.com/learn/low-level-design/concurrency/intro) | Article body; primitives, language reference, three problem categories. |
| [Correctness](https://www.hellointerview.com/learn/low-level-design/concurrency/correctness) | Preview; race example and approach summaries. Detailed solutions gated. |
| [Coordination](https://www.hellointerview.com/learn/low-level-design/concurrency/coordination) | Preview; waiting/backlog problem and approach overview. Details gated. |
| [Scarcity](https://www.hellointerview.com/learn/low-level-design/concurrency/scarcity) | Preview; pool exhaustion and approach summaries. Details gated. |
| [Connect Four](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/connect-four) | Public worked design, implementation text, verification, extensions. |
| [Amazon Locker](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/amazon-locker) | Public worked design, implementation text, verification, extensions. |
| [Elevator](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/elevator) | Public worked design, algorithms, implementation text, extensions; verification section is publicly present. |
| [Parking Lot](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/parking-lot) | Preview through requirements; later design/implementation/verification mostly headings. |
| [File System](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/file-system) | Preview through requirements and short entity lead-in; solution gated. |
| [Movie Ticket Booking](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/bookmyshow) | Preview through requirements and candidate entities; verification test titles visible, test bodies gated. |
| [Logging Service](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/logging-service) | Preview through detailed requirements, including composition and atomic-record discussion; solution gated. |
| [Rate Limiter](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/rate-limiter) | Preview through requirements and short entity lead-in; algorithms and thread-safety solution gated. |
| [Inventory Management](https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/inventory-management) | Preview through requirements and short entity lead-in; synchronization and transfer solution gated. |

The public material supports this process recommendation. It does not establish a complete production design for any of these systems, nor validate our framework-specific adaptations. A later wiki ingestion could make this PARA research discoverable through the vault's normal query path; no ingestion was performed.
