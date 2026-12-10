<div align="center">

# System Design Academy

**Learn how real systems work—from the first request to production architecture.**

[Explore the academy](https://systemdesign.academy) · [Browse the curriculum](https://systemdesign.academy/learn) · [View case studies](https://systemdesign.academy/case-studies)

An open, vendor-neutral learning resource for understanding system design, distributed systems, and the trade-offs behind reliable software.

</div>

---

## What you'll find

System Design Academy turns architecture concepts into a structured, practical learning path. Start with the fundamentals, follow a request through a system, and build toward production-scale designs.

- **A structured curriculum** covering 12 areas, from networking and databases to distributed systems and cloud architecture.
- **Focused lessons** with plain-English explanations, request flows, Mermaid diagrams, examples, trade-offs, and review questions.
- **20 system design case studies** spanning products and common engineering problems.
- **Interview practice** for junior, mid-level, and senior engineers, with prompts and evaluation guidance.
- **A searchable glossary** with concise definitions and concrete examples.
- **Quick search** across lessons and case studies. Press **Ctrl+K** on Windows/Linux or **⌘K** on macOS.
- **English and Tamil reading**, with a site-wide language switch and selection-based Tamil translation for lesson text.
- **Personal study progress**, with per-lesson completion and text highlights saved in browser local storage.
- **Responsive reading tools**, including mobile-friendly layouts, a table of contents, reading progress, quizzes, and previous/next lesson navigation.
- **Installable PWA support**, with home-screen icons, offline access to previously opened pages, and an offline fallback page.
- **Light mode by default**, with a theme toggle and remembered preference.

## Learning path

| Stage | Focus |
| --- | --- |
| Foundations | Requirements, requests, APIs, and core architecture concepts |
| Scale and data | Databases, caches, load balancing, and asynchronous work |
| Distributed systems | Consistency, coordination, failure handling, and observability |
| Production design | Case studies, operational concerns, and interview practice |

### Curriculum areas

Fundamentals · Architecture Patterns · Networking · Database Engineering · Scalability · Distributed Systems · Messaging & Event Processing · Backend Architecture · Security · Cloud & DevOps · Performance & Observability · Advanced Architecture

## Tech stack

- [Next.js](https://nextjs.org/) 16 with the App Router and static route generation
- [React](https://react.dev/) 19 and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [MDX](https://mdxjs.com/) for the methodology page
- [Mermaid](https://mermaid.js.org/) for architecture diagrams
- [Lucide](https://lucide.dev/) for icons
- [pnpm](https://pnpm.io/) for package management

## Run locally

### Requirements

- Node.js 22
- pnpm 10

The repository also includes a `.mise.toml` tool configuration for the Node.js and pnpm versions.

### Setup

```bash
git clone https://github.com/thanusan1/System-design.git
cd System-design
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The development server reloads as you edit files.

The service worker is registered in production builds. To test installation and offline behavior locally, build and run the production server, then open the site at `http://localhost:3000` (localhost is treated as a secure context by browsers).

### Available commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm typecheck` | Run the TypeScript compiler without emitting files |
| `pnpm format` | Format files with oxfmt |

On Windows, if `pnpm build` does not recognize the `NODE_ENV=production` assignment in the package script, run the platform-independent Next.js command directly:

```bash
pnpm exec next build
```

## Project structure

```text
src/
├── app/
│   ├── case-studies/        Case study index and detail routes
│   ├── glossary/            Searchable system design glossary
│   ├── interview/           Interview prompts and practice guides
│   ├── learn/               Curriculum, category, and lesson routes
│   ├── methodology/         MDX learning methodology page
│   ├── search/              Full search page
│   ├── globals.css          Global styles, theme tokens, and responsive rules
│   ├── layout.tsx           Shared layout, metadata, header, and footer
│   └── page.tsx             Home page
├── components/              Shared UI and interactive learning components
└── lib/
    ├── content.ts           Lesson and case study content helpers
    └── curriculum.ts        Curriculum, case study, and glossary data
```

## Updating the learning content

- **Add or edit a topic:** update the category and topic data in `src/lib/curriculum.ts`. Lesson routes and static parameters are derived from this data.
- **Customize a lesson:** add topic-specific content in `src/lib/content.ts`. Topics without a specialized entry use the shared lesson template and fallback content.
- **Update case studies or glossary entries:** edit the corresponding data in `src/lib/curriculum.ts`.
- **Edit the methodology page:** update `src/app/methodology/page.mdx`.
- **Change global styling or theme colors:** edit `src/app/globals.css`.

Keep system design explanations vendor-neutral where possible, state assumptions clearly, and describe trade-offs rather than presenting one architecture as universally correct.

## Deployment

This is a Next.js application and can be deployed to a Next.js-compatible host, such as [Vercel](https://vercel.com/). No application environment variables are currently required for the core site.

## Contributing

Contributions that improve clarity, correctness, accessibility, or learning value are welcome. Before opening a pull request:

1. Keep changes focused and consistent with the existing structure.
2. Run `pnpm typecheck`.
3. Run a production build with `pnpm build` (or `pnpm exec next build` on Windows if needed).
4. Include the reasoning or sources for corrections to technical explanations.

## License

No license is currently specified in this repository. Please contact the repository owner before redistributing or reusing its contents.
