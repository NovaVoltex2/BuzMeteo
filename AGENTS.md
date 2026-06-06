# Buzmeteo

**Turn tomorrow's forecast into today's business decisions.**

Buzmeteo helps local businesses understand how weather impacts operations, sales, staffing, customer demand, and daily decision-making.

---

# Product Vision

Buzmeteo transforms weather data into actionable business intelligence for local businesses.

Instead of simply displaying forecasts, Buzmeteo answers:

* Will customer traffic increase tomorrow?
* Should staff schedules change?
* Will rain affect sales?
* Should inventory or delivery operations adjust?
* What proactive actions should the business take?

---

# Target Users

Primary customers:

* Restaurants
* Cafes
* Retail stores
* Event venues
* Delivery businesses

Future expansion:

* Hotels
* Tourism businesses
* Outdoor entertainment
* Agriculture vendors
* Logistics businesses

---

# Tech Stack

## Frontend

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Shadcn UI
* React Hook Form
* Zod

## Backend / Database

* Supabase
* PostgreSQL
* Supabase Auth
* Row Level Security (RLS)

## External APIs

* WeatherAI API

## Infrastructure

* Netlify (recommended)
* Supabase Hosting
* Edge Functions (when required)

---

# Architecture Principles

## 1. Server Components by Default

Use React Server Components unless interactivity is required.

Only use `"use client"` when:

* Event handlers are required
* Browser APIs are needed
* Client state is necessary
* Complex UI interactivity exists

Avoid unnecessary client components.

**Rule:** interactive leaf nodes only.

---

## 2. Thin Routes, Fat Features

The `/app` directory is **routing and composition only**.

Never place business logic inside route files.

Route files should:

* authenticate users
* fetch data
* compose UI
* call server actions

Business logic belongs inside:

```txt
/features/*
```

---

## 3. Feature-Based Architecture

Organize by **business domain**, not file type.

Bad:

```txt
components/
hooks/
services/
utils/
```

Good:

```txt
features/
  auth/
  weather/
  recommendations/
  dashboard/
```

Each feature owns:

* UI
* actions
* validation
* hooks
* types
* business logic
* services

This improves:

* scalability
* maintainability
* testing
* ownership
* feature deletion

---

## 4. Type Safety Everywhere

Strict TypeScript.

Never use:

```ts
any
```

Prefer:

```ts
unknown
```

Validate all external data with:

* Zod
* Database typing
* API response schemas

---

## 5. Clean Architecture

Follow this flow:

```txt
UI
↓
Server Actions
↓
Services
↓
Database / APIs
```

Never access database directly inside UI components.

---

# Recommended Project Structure

```txt
src/
│
├── app/                                # Routing layer ONLY
│   │
│   ├── (marketing)/                   # Public website
│   │   ├── page.tsx
│   │   ├── about/
│   │   ├── pricing/
│   │   ├── contact/
│   │   └── layout.tsx
│   │
│   ├── (auth)/                        # Authentication routes
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   ├── reset-password/
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/                   # Protected application
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── error.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── business/
│   │   │   ├── page.tsx
│   │   │   └── edit/
│   │   │
│   │   ├── forecast/
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   │
│   │   ├── insights/
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   │
│   │   ├── recommendations/
│   │   │   └── page.tsx
│   │   │
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── api/                           # Route handlers ONLY
│   │   ├── webhook/
│   │   └── health/
│   │
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
│
├── features/                          # Domain-driven architecture
│   │
│   ├── auth/
│   │   ├── actions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── business/
│   │   ├── actions/
│   │   ├── components/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── types/
│   │   └── constants/
│   │
│   ├── weather/
│   │   ├── actions/
│   │   ├── components/
│   │   ├── services/
│   │   ├── weather-api/
│   │   ├── schemas/
│   │   ├── transformers/
│   │   └── types/
│   │
│   ├── analytics/
│   │   ├── actions/
│   │   ├── services/
│   │   ├── calculations/
│   │   └── types/
│   │
│   ├── recommendations/
│   │   ├── actions/
│   │   ├── services/
│   │   ├── recommendation-engine/
│   │   ├── schemas/
│   │   └── types/
│   │
│   └── dashboard/
│       ├── components/
│       ├── services/
│       └── hooks/
│
├── components/                        # Shared reusable UI ONLY
│   │
│   ├── ui/                            # shadcn components
│   ├── forms/
│   ├── layout/
│   ├── charts/
│   ├── shared/
│   ├── feedback/
│   └── icons/
│
├── lib/                               # Framework-level utilities
│   │
│   ├── auth/
│   ├── cache/
│   ├── constants/
│   ├── env/
│   ├── errors/
│   ├── permissions/
│   ├── utils/
│   ├── validators/
│   └── logger/
│
├── server/                            # Server-only logic
│   │
│   ├── db/
│   ├── supabase/
│   ├── weather-api/
│   └── services/
│
├── hooks/                             # Global reusable hooks
│
├── types/                             # Shared global types
│
├── config/                            # App config
│   ├── navigation.ts
│   ├── dashboard.ts
│   └── site.ts
│
├── constants/
│
├── schemas/                           # Shared zod schemas
│
├── styles/
│
├── public/
│   ├── icons/
│   ├── images/
│   └── logos/
│
└── tests/
    ├── unit/
    ├── integration/
    ├── e2e/
    └── mocks/
```

---

# Folder Responsibilities

## `/app`

Purpose:

**Routing only**

Allowed:

* layouts
* loading states
* error boundaries
* route composition
* server-side fetching
* authentication checks

Not allowed:

* business logic
* database logic
* transformations
* validation logic

---

## `/features`

Purpose:

**Business domains**

Everything related to a feature lives together.

Example:

```txt
features/weather/
```

Owns:

* API calls
* UI
* validation
* logic
* transformations
* actions

---

## `/components`

Purpose:

Reusable generic UI.

Must be business-agnostic.

Bad:

```txt
components/weather-card
```

Good:

```txt
components/card
```

Feature-specific UI belongs inside feature folders.

---

## `/server`

Purpose:

Server-only code.

Must never enter client bundle.

Examples:

* database
* Supabase admin
* API clients
* secure services

Use:

```ts
import "server-only"
```

when required.

---

# Naming Conventions

## Files

Use kebab-case:

```txt
weather-card.tsx
business-form.tsx
forecast-chart.tsx
```

## Components

Use PascalCase:

```tsx
WeatherCard
BusinessProfileForm
ForecastChart
```

## Hooks

Prefix with:

```ts
use
```

Example:

```ts
useWeatherForecast()
```

---

# Data Fetching Rules

Prefer:

### Server Components

For:

* dashboard data
* forecasts
* analytics
* recommendations

Avoid unnecessary client fetching.

---

## Server Actions

Preferred for:

* mutations
* forms
* updates
* submissions

Example:

```txt
features/business/actions/update-business.ts
```

Avoid API routes unless:

* webhook
* third-party callback
* public API endpoint

---

# Validation Rules

All user input MUST be validated.

Required:

```ts
Zod
```

Example:

```txt
schemas/business.schema.ts
schemas/login.schema.ts
```

Never trust:

* form data
* API input
* query params
* external API responses

---

# Authentication Rules

Supabase Auth only.

Requirements:

* protected routes
* middleware auth checks
* role validation
* secure session handling

Never trust client auth state.

Always verify server-side.

---

# Security Rules

## Secrets

Never expose:

* service role keys
* API secrets
* admin credentials

Use:

```txt
.env.local
```

Only expose public keys using:

```txt
NEXT_PUBLIC_
```

---

## Database Security

Must use:

### Row Level Security (RLS)

Policies required for:

* business profiles
* forecasts
* recommendations
* user data

No table should be publicly writable.

---

## Input Security

Always validate:

* forms
* search params
* route params
* external payloads

Sanitize outputs.

---

# Performance Rules

## Server First

Prefer server rendering.

Avoid `"use client"` abuse.

---

## Lazy Loading

Use dynamic imports for:

* charts
* analytics
* heavy components

---

## Caching

Cache:

* weather responses
* recommendation calculations

Avoid duplicate requests.

---

# Code Quality Rules

Required:

* ESLint
* Prettier
* Husky
* lint-staged

CI checks:

```txt
lint
typecheck
test
build
```

No merge if failing.

---

# Testing Strategy

## Unit Tests

Test:

* utilities
* calculations
* business logic

Tool:

```txt
Vitest
```

---

## Integration Tests

Test:

* server actions
* database logic

---

## E2E Tests

Test:

* authentication
* dashboard
* onboarding

Tool:

```txt
Playwright
```

---

# MVP Scope

## Included Features

### Authentication

* Sign up
* Login
* Password reset

### Business Profile

* Business details
* Category
* Operating hours

### Weather Forecast Retrieval

* Daily weather
* Weekly forecast

### Business Impact Analysis

* Weather-sales correlation
* Staffing insights

### Daily Recommendations

* Operational suggestions
* Inventory recommendations

### Dashboard

* Weather overview
* Forecast insights
* Actionable recommendations

---

# Out of Scope (MVP)

Not building yet:

* Payments
* SMS
* Teams
* Multi-location management
* Advanced analytics
* AI forecasting models

---

# Engineering Rules

Before writing code:

Read relevant documentation inside:

```txt
node_modules/next/dist/docs/
```

Check:

* deprecations
* breaking changes
* migration notes

Never use deprecated APIs.

Prefer official Next.js recommendations.

Stay aligned with App Router best practices.

---

# Golden Rule

Keep routes thin.

Keep features isolated.

Keep server logic secure.

Keep components reusable.

Optimize for long-term maintainability over short-term speed.
