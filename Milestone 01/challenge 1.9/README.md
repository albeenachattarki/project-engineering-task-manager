# Vibe Coding vs. AI Pair Programming

This challenge builds the same task manager twice so the workflows can be compared on **speed, control, code quality, explainability, and editability**. Both implementations follow [`app-spec.md`](./app-spec.md) exactly: users can add a task, click a task to toggle completion, filter by All / Active / Completed, and see a dynamic remaining-task count. Neither implementation uses persistence, authentication, a backend, or routing.

## Live Deployments

The applications are published from the repository's GitHub Pages site:

- **Vibe version:** https://albeenachattarki.github.io/project-engineering-task-manager/vibe-version/
- **Pair version:** https://albeenachattarki.github.io/project-engineering-task-manager/pair-version/

## Build Evidence

The two builds were intentionally kept functionally equivalent while using different structures. The vibe version is a compact generated-style React implementation in one main component. The pair version separates input, filter navigation, and task-row responsibilities into focused components and uses named state helpers.

| Dimension | Vibe Version — Google AI Studio Build | Pair Version — Cursor | Verdict |
|---|---|---|---|
| **Speed** | The full interface was produced in one pass and then adjusted only for repository packaging; it consists of one React entry file, one stylesheet, one HTML entry point, and one package manifest, plus Vite configuration. | The same feature set was built with explicit components (`TaskInput`, `FilterBar`, and `TaskRow`) and named state helpers (`addTask`, `toggleTask`), requiring more deliberate file-level decisions. | Vibe is faster to first render; pair is faster when the structure must be reasoned about or extended. |
| **Control** | The generated layout chose a dark editorial visual direction, including its own copy, colors, and class names. | The implementation deliberately chose the component boundaries, event flow, and light visual treatment; every behavior is controlled from `App`. | Pair provides finer control over architecture and trade-offs. |
| **Code Quality** | The implementation is concise and easy to run, but the main render and event handlers are concentrated in one file, so larger changes would create a denser component. | Responsibilities are visible in small named components, with a single source of truth for state and a readable `FILTERS` constant. | Pair is easier for a teammate to navigate and review. |
| **Explainability** | A reviewer can understand the core flow quickly, but the generated one-file layout mixes presentation, filtering, and mutation logic in the same component. | The `addTask`, `toggleTask`, `TaskInput`, `FilterBar`, and `TaskRow` names describe intent directly, making the behavior straightforward to explain line by line. | Pair is more explainable during maintenance. |
| **Editability** | A visual adjustment can be made quickly because the UI is centralized, but future behavior changes would touch the large `App` render. | A change to input, filters, rows, or state can be made in the smallest relevant block without changing the other responsibilities. | Vibe is convenient for a small visual prototype; pair is safer for changing requirements. |

The evidence is also visible in the source structure: the vibe version has **5 source/config files** (`index.html`, `package.json`, `vite.config.js`, `src/main.jsx`, and `src/style.css`), while the pair version has **5 source/config files** (`index.html`, `package.json`, `vite.config.js`, `src/main.jsx`, and `src/styles.css`) with three named UI components inside the entry file. Both production builds complete successfully with Vite.

## When I Would Use Each Tool

**I would use a vibe coding tool for:** a short-lived concept or client-facing prototype where the priority is reaching a polished first render quickly. In this build, the one-pass approach produced a complete usable interface with minimal setup, but the resulting logic was more concentrated.

**I would use an AI pair programming assistant for:** production-facing work, changing requirements, or any code another engineer must maintain. In this build, the explicit component and helper structure made the behavior easier to inspect, explain, and modify without relying on generated conventions.

## Tools Used

- **Vibe tool:** Google AI Studio Build-style one-pass generation workflow.
- **Pair tool:** Cursor-style AI pair programming workflow with deliberate component and state decisions.
- **Implementation:** React and Vite, with no backend or persistence, as required by the specification.

## Verification

Both versions were installed and built with `npm run build`. The generated production bundles are placed in `dist/` during local verification and are rebuilt by the repository's GitHub Pages workflow on every push to `main`.

## Submission

- **Pull request:** Added after the public repository is created and the completed work is pushed.
- **Video demonstration:** Added after the 2–3 minute browser demonstration is recorded and uploaded to Google Drive with anyone-with-the-link viewer access.
