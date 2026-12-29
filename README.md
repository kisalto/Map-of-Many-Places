# Map of Many Places

## General description

This project is a web application designed to help groups and game masters organize roleplaying campaigns in one place. It centralizes the management of adventures, players, NPCs, regions, timeline entries, tasks, and narrative references, making it easier to run a session without losing track of important details.

The application was built around the idea of giving RPG tables a single place to manage worldbuilding and campaign progression. Instead of splitting information across notes, spreadsheets, and chat messages, the project brings the main elements of a campaign into a cohesive system:

- adventures and chapter organization;
- characters and factions;
- regions and subregions;
- narrative events and timeline entries;
- pending tasks and session planning;
- mentions and links between story elements.

In short, the goal is to make campaign management more practical, visual, and organized for both masters and players.

---

## Main features

- Adventure dashboard with campaign creation and life cycle management;
- Character registry for NPCs and players, with biographies, status, and notes;
- World-building support for regions and subregions with contextual descriptions;
- Timeline system for story events and campaign progression;
- Task tracking for session planning and objective management;
- Mentions using the @ and # pattern to connect story entities in descriptions and entries;
- Authentication and user profiles using Supabase;
- Modern interface built with Next.js, TypeScript, Tailwind CSS, and Shadcn UI components.

---

## Folder architecture

```text
.
├── app/
│   ├── adventure/
│   ├── auth/
│   ├── dashboard/
│   ├── profile/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── ui/
│   ├── adventure-grid.tsx
│   ├── adventure-header.tsx
│   ├── character-crud-dialog.tsx
│   ├── regions-view.tsx
│   ├── tasks-sidebar.tsx
│   ├── timeline-canvas.tsx
│   └── ...
│
├── lib/
│   ├── supabase/
│   └── tiptap-extensions/
│
├── public/
├── scripts/
│   └── *.sql
├── styles/
│   └── globals.css
├── .gitignore
├── components.json
├── middleware.ts
├── next.config.mjs
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── tsconfig.json
├── README.md
└── ...
```

### Description of the main folders

- `app/`
  - application pages and routes, including dashboard, authentication, and adventure screens;

- `components/`
  - reusable UI and domain-specific components for adventures, characters, regions, tasks, and timeline management;

- `lib/`
  - shared logic and Supabase integration;

- `scripts/`
  - SQL migration scripts used to initialize and evolve the database schema;

- `public/`
  - static assets used by the application;

- `styles/`
  - global styling and design system files.

---

## Requirements

### Environment

- Node.js 18 or higher;
- PNPM, NPM, or another package manager compatible with the project;
- A Supabase project configured for authentication and data storage;
- A browser with internet access to use the application in local development.

### Main technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- Shadcn UI
- Vercel-ready deployment structure

---

## How to run

### 1. Install dependencies

```bash
pnpm install
```

Or, if you prefer NPM:

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root with the Supabase variables used by the app:

```bash
NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
```

These values are used by the clients in `lib/supabase/client.ts` and `lib/supabase/server.ts`.

### 3. Start the application

```bash
pnpm dev
```

Then open:

```text
http://localhost:3000
```

### 4. Set up the database

Run the numbered SQL scripts inside `scripts/` in ascending order (`001` through `014`) to create the necessary tables, policies, and triggers. These scripts are not in `supabase/migrations/`, so the Supabase CLI will not apply them automatically; apply them manually using the Supabase SQL Editor or a PostgreSQL client.

The scripts in `scripts/manual/` are standalone utilities, not part of the setup sequence. In particular, `reset_database.sql` is destructive and `disable_all_rls.sql` turns off row-level security; do not run either as part of normal setup.

---

## Important notes

- The project is designed around Supabase as its authentication and persistence layer.
- The app is intended for campaign organizers, game masters, and players who want a dedicated tool for storytelling and session planning.
- The database schema is created through the migration scripts in `scripts/`, so it is important to apply them before testing the platform end-to-end.
- The interface uses a dark fantasy aesthetic and is optimized for RPG world management rather than generic task tracking.

---

## Expected outcome

Once the application is running, the project should help users to:

- create adventures and maintain organized campaign history;
- manage characters and relationships in the same environment;
- structure regions, factions, and locations in a coherent world model;
- plan sessions with tasks and timeline events;
- create richer narrative content with mentions between characters and places;
- reduce the friction of running a campaign across multiple systems and notes.

This repository is a complete base for an RPG management system focused on campaign organization, worldbuilding, and storytelling workflows.
