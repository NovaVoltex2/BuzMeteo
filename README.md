# Buzmeteo 🌦️💼

**Turn tomorrow's forecast into today's business decisions.**

Buzmeteo is a specialized business intelligence platform that transforms weather data into actionable operational insights for local businesses like restaurants, cafes, and retail stores.

---

## 🚀 Vision
Instead of just displaying forecasts, Buzmeteo answers critical business questions:
- Will customer traffic increase tomorrow based on the heatwave?
- Should I increase staff for the patio if the rain stops early?
- How should inventory adjust for the upcoming cold snap?

---

## 🛠️ Tech Stack
- **Frontend**: Next.js 15+ (App Router), TypeScript, Tailwind CSS, Shadcn UI
- **Backend/DB**: Supabase (PostgreSQL, Auth, RLS)
- **State/Forms**: React Hook Form, Zod
- **APIs**: WeatherAI API

---

## 📂 Project Architecture
Buzmeteo follows a **Feature-Based Architecture**. Logic is organized by business domain rather than technical type.

### Directory Overview
- `src/app/`: **Routing & Composition only**. Thin routes, no business logic.
- `src/features/`: **The Core**. Domain-driven modules (e.g., `weather`, `auth`, `analytics`). Each feature owns its components, actions, services, and types.
- `src/components/`: **Shared UI**. Business-agnostic generic components (buttons, inputs, cards).
- `src/server/`: **Secure Zone**. Server-only logic (Supabase admin, API clients).
- `src/lib/`: **Utilities**. Framework-level helpers and configurations.

### Architectural Principles
1. **Server Components by Default**: Use RSCs for data fetching to minimize client-side bundle size.
2. **Thin Routes, Fat Features**: Route files should only authenticate, fetch data, and compose the UI.
3. **Type Safety Everywhere**: Strict TypeScript and Zod validation for all external data.
4. **RLS First**: All database tables must have Row Level Security enabled.

---

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (Latest LTS)
- `pnpm` (Highly recommended)

### 2. Installation
```bash
git clone https://github.com/your-repo/buzmeteo.git
cd buzmeteo
pnpm install
```

### 3. Environment Setup
Copy the example environment file and fill in your credentials from Supabase and WeatherAI.
```bash
cp .env.local.example .env.local
```

### 4. Running Locally
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🏗️ Development Workflow

### Adding a New Feature
1. Create a folder in `src/features/[feature-name]`.
2. Add necessary subfolders: `components`, `actions`, `services`, `types`.
3. Export the primary components for use in `src/app`.

### Adding a UI Component
- Use the Shadcn CLI: `npx shadcn@latest add [component-name]`
- Components will be added to `src/components/ui`.

---

## 📄 License
This project is proprietary and confidential.

---

## 🤝 Contributing
Please read the internal `AGENTS.md` for strict coding standards and folder responsibilities before submitting a Pull Request.
