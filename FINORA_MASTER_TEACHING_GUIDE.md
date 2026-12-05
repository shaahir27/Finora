# Finora Smart School FinTech Zero to Pro Master Teaching Guide

> **Why this guide is structured differently:** Reading raw code files without understanding the underlying concepts feels overwhelming. Reading giant architecture diagrams before understanding each small box feels hectic.
>
> So this guide teaches **Finora** step by step like a calm senior mentor sitting beside you:
> 1. **Plain-English Glossary First:** Understand every buzzword before seeing code.
> 2. **Component by Component, Sub-Step by Sub-Step:** Every component breaks complex flows into **small 3–6 box sub-diagrams first**, immediately followed by a **clear step-by-step Diagram Explanation**, every file and function clearly linked, and **then** one **Final Combined Diagram for that component** (also explained step by step!).
> 3. **One Complete Master Diagram at the End:** Once every part makes sense individually, **Part 8** snaps every piece into one end-to-end system map, explains all 5 architectural layers, traces 5 live requests, and prepares you for **Software Engineer, System Architect, and Database Designer** grilling.
>
> *(Per your scope: `build_history/` logs and `.env` secrets are omitted. Every remaining 196 non-ignored workspace files, function names, SQL rules, and design trade-offs are directly verified from disk.)*

---

## Table of Contents

- [Part 1 Simple Glossary Governing Principles and Complete File Atlas](#part-1-simple-glossary-governing-principles-and-complete-file-atlas)
  - [1A Plain English Tech and FinTech Glossary](#1a-plain-english-tech-and-fintech-glossary)
  - [1B Finora Six Non Negotiable Governing Principles](#1b-finora-six-non-negotiable-governing-principles)
  - [1C Complete 196 File Repository Atlas](#1c-complete-196-file-repository-atlas)
- [Part 2 Component 1 Monorepo Build System Scripts and Docs](#part-2-component-1-monorepo-build-system-scripts-and-docs)
  - [2A Monorepo Diagrams Step by Step then Final](#2a-monorepo-diagrams-step-by-step-then-final)
  - [2B Root Tooling Configs and Helper Scripts](#2b-root-tooling-configs-and-helper-scripts)
  - [2C All 19 Specification Blueprints](#2c-all-19-specification-blueprints)
- [Part 3 Component 2 Database Engine Migrations and RLS](#part-3-component-2-database-engine-migrations-and-rls)
  - [3A Beginner DBA Lesson Derived Ledger Decimal and Row Locks](#3a-beginner-dba-lesson-derived-ledger-decimal-and-row-locks)
  - [3B Database Diagrams Step by Step Slices then Final ER Diagram](#3b-database-diagrams-step-by-step-slices-then-final-er-diagram)
  - [3C Prisma Singleton Schema Migrations and Seeds](#3c-prisma-singleton-schema-migrations-and-seeds)
- [Part 4 Component 3 Authentication Authorization and Security Trade Offs](#part-4-component-3-authentication-authorization-and-security-trade-offs)
  - [4A AuthN vs AuthZ Explained Simply](#4a-authn-vs-authz-explained-simply)
  - [4B Security Diagrams Step by Step Flows then Final Security Map](#4b-security-diagrams-step-by-step-flows-then-final-security-map)
  - [4C Every Auth and Security File Explained](#4c-every-auth-and-security-file-explained)
  - [4D Auth Alternatives Chosen Rejected and Drawbacks](#4d-auth-alternatives-chosen-rejected-and-drawbacks)
- [Part 5 Component 4 Deterministic Rules Engine and Core Financial Actions](#part-5-component-4-deterministic-rules-engine-and-core-financial-actions)
  - [5A Payment Engine Diagrams Step by Step Pipeline State Machines then Final Diagram](#5a-payment-engine-diagrams-step-by-step-pipeline-state-machines-then-final-diagram)
  - [5B Pure Rules Package Formulas and Off By One Trap](#5b-pure-rules-package-formulas-and-off-by-one-trap)
  - [5C Core Financial Server Actions Ledger Fees Offline Students Parents](#5c-core-financial-server-actions-ledger-fees-offline-students-parents)
- [Part 6 Components 5 and 6 Razorpay Webhooks GST Receipts Reminders Tally and Push](#part-6-components-5-and-6-razorpay-webhooks-gst-receipts-reminders-tally-and-push)
  - [6A Component 5 Razorpay Step by Step Diagrams then Final Payment Diagram](#6a-component-5-razorpay-step-by-step-diagrams-then-final-payment-diagram)
  - [6B Razorpay Package Payment Actions and Raw Webhook Route](#6b-razorpay-package-payment-actions-and-raw-webhook-route)
  - [6C Component 6 Operations Step by Step Diagrams then Final Operations Diagram](#6c-component-6-operations-step-by-step-diagrams-then-final-operations-diagram)
  - [6D Receipts Defaulters Reminders Reports and Web Push Actions](#6d-receipts-defaulters-reminders-reports-and-web-push-actions)
- [Part 7 Components 7 8 and 9 AI Bank Match Nextjs UI PWA Offline and Tests](#part-7-components-7-8-and-9-ai-bank-match-nextjs-ui-pwa-offline-and-tests)
  - [7A Component 7 AI and Bank Match Step by Step Diagrams then Final AI Diagram](#7a-component-7-ai-and-bank-match-step-by-step-diagrams-then-final-ai-diagram)
  - [7B Every File in AI Package AI Actions and Bank Reconciliation](#7b-every-file-in-ai-package-ai-actions-and-bank-reconciliation)
  - [7C Component 8 Frontend State Offline and PWA Step by Step Diagrams then Final UI Diagram](#7c-component-8-frontend-state-offline-and-pwa-step-by-step-diagrams-then-final-ui-diagram)
  - [7D Web Configs PWA Libs Shell Pages 23 Components and 8 Languages](#7d-web-configs-pwa-libs-shell-pages-23-components-and-8-languages)
  - [7E Component 9 Complete Vitest Test Suite Breakdown](#7e-component-9-complete-vitest-test-suite-breakdown)
- [Part 8 Complete Integrated System Diagram Traces Trade Offs and Interview Grilling](#part-8-complete-integrated-system-diagram-traces-trade-offs-and-interview-grilling)
  - [8A Final Complete End to End System Architecture Diagram](#8a-final-complete-end-to-end-system-architecture-diagram)
  - [8B Five Real World System Traces From Browser Tap to Postgres Commit](#8b-five-real-world-system-traces-from-browser-tap-to-postgres-commit)
  - [8C System Architecture Database and Security Trade Off Matrix](#8c-system-architecture-database-and-security-trade-off-matrix)
  - [8D Twenty Tough Panel Questions With Model Answers and Code Honesty](#8d-twenty-tough-panel-questions-with-model-answers-and-code-honesty)

---

## Part 1 Simple Glossary Governing Principles and Complete File Atlas

### 1A Plain English Tech and FinTech Glossary

Read this glossary once before diving into files. Every single term below appears inside Finora's architecture.

#### Category 1 Monorepo and Language Tools

| Term | Plain-English Meaning | Why Finora Needs It |
|---|---|---|
| **Monorepo** | Storing multiple separate apps and reusable code libraries inside one single Git repository instead of 5 separate repos. | Keeps Next.js web app (`apps/web`) physically separate from pure rules (`packages/rules`) and DB schema (`packages/db`), while updating types across all of them in one commit. |
| **pnpm Workspaces** | Package manager feature (`workspace:*`) that links local folders (`packages/*`) together instantly without publishing to the public npm registry. | Lets `apps/web` write `import { computeDefaulterScore } from "@smart-school/rules"` cleanly. |
| **Turborepo** | Build task runner (`turbo.json`) that figures out build order automatically and caches unchanged build results. | Guarantees `@smart-school/rules`, `@smart-school/db`, `@smart-school/payments`, and `@smart-school/ai` compile *before* `apps/web`. |
| **Strict TypeScript** | Extra compiler safety flags (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`). | Forces code to handle possibly `undefined` array lookups (`items[0]`) and optional fields *before* money calculations crash at runtime. |

#### Category 2 Web Architecture Next.js Browser vs Server

| Term | Plain-English Meaning | Why Finora Needs It |
|---|---|---|
| **Client (Browser / Phone)** | Code executing on the user's laptop or phone inside Chrome/Safari (`"use client"` components, React hooks, IndexedDB). | Anyone can open Chrome DevTools (`F12`), edit browser state, or fake client parameters — so zero secrets or final security checks may live only on the client. |
| **Server (Node.js Backend)** | Code executing in protected server memory holding database passwords, Razorpay secrets, and Gemini API keys. | Every monetary write, balance check, OTP check, and AI prompt executes safely on the server. |
| **Server Component** | Default React component in Next.js App Router that runs only on the server and streams rendered HTML to the browser. | Queries PostgreSQL directly and keeps database libraries out of browser JavaScript bundles. |
| **Server Action** | Type-safe function on the server (`"use server"`) that a Client button calls like a regular async JS function (Next.js quietly makes a `POST` request behind the scenes). | Powers Finora's mutations (`recordPayment`, `applyWaiver`, `createStudent`). Because outsiders can craft `POST` payloads directly, every Server Action must re-check user permissions inside itself! |
| **API Route** | Raw HTTP URL endpoint (`route.ts` such as `/api/webhooks/razorpay` or `/api/auth/...`) handling direct HTTP calls from external systems. | Needed when third-party servers like Razorpay POST payment notifications without a human user session cookie. |
| **Edge Middleware** | Tiny security checkpoint (`middleware.ts`) running at the edge *before* any page renders. | Instantly redirects unauthenticated users to login or bounces a `parent` trying to open `/admin/ledger` back to `/parent/dues`. |

#### Category 3 Security Authentication and Databases

| Term | Plain-English Meaning | Why Finora Needs It |
|---|---|---|
| **Authentication (AuthN)** | Answering **"Who are you?"** (verifying password or OTP). | Admin logs in with email + password (`bcryptjs`); Parent logs in with Phone SMS OTP (or Email OTP) verified via Supabase + NextAuth. |
| **Authorization (AuthZ)** | Answering **"What are you allowed to see or do?"** | Prevents a logged-in Parent from calling Admin actions (`applyWaiver`) or viewing another family's student (**IDOR defense**). |
| **JWT Cookie** | Cryptographically signed tamper-proof identity badge stored in an `HttpOnly` cookie (browser JavaScript cannot read it). | Carries `{ id, role, schoolId, parentLinkId }` across page loads without hitting the DB on every middleware request. |
| **OTP and `shouldCreateUser: false`** | One-Time Password login. Left at defaults, Supabase silently creates a brand-new empty account for unknown numbers! | Finora is admin-provisioned only. Passing `shouldCreateUser: false` ensures strangers who weren't registered by their school get a clear error instead of landing in a broken empty portal. |
| **TRAI DLT Compliance** | Indian telecom anti-spam law requiring corporate GST/PAN verification + paid fee + multi-day approval before bulk SMS delivery works live. | Explains why Finora pairs real Twilio config underneath with Supabase Test OTP sandbox + standing Email OTP fallback so demos never stall on telecom bureaucracy. |
| **IDOR (Insecure Direct Object Reference)** | Bug where changing `?studentId=stu-2` in a request lets you steal another user's private receipts or dues. | Stopped by ignoring client user IDs and checking DB `GuardianOf` links against the verified server session. |
| **PostgreSQL and Prisma ORM** | Relational SQL database (`PostgreSQL`) + typed TypeScript query builder (`Prisma`). | Gives ACID reliability, typed queries, migrations, and SQL enforcement for multi-tenant school ledgers. |
| **Connection Pooler (PgBouncer Port 6543 vs Direct Port 5432)** | Serverless Next.js workers open many short connections quickly; PgBouncer (`6543`) reuses shared DB connections efficiently. Direct port (`5432`) bypasses pooling. | Runtime queries use `DATABASE_URL` (`6543` + `?pgbouncer=true`); `prisma migrate` and RLS scripts use `DIRECT_URL` (`5432`) because schema locks need direct sessions. |
| **RLS (Row-Level Security)** | PostgreSQL database-level firewall rules (`CREATE POLICY`) that hide rows automatically inside SQL itself unless the user owns them. | Defends Supabase PostgREST & Realtime SDK queries directly inside Postgres (`20261205000001_fix_rls_role_guard.sql`). |

#### Category 4 FinTech Accounting Payments and Tax

| Term | Plain-English Meaning | Why Finora Needs It |
|---|---|---|
| **Derived Accounting** | Never storing a mutable `remaining_balance` column; instead, summing immutable payment (`Transaction`) and `Waiver` rows dynamically. | Prevents permanent ledger drift when cheques bounce or reversals happen, and keeps full forensic history. |
| **`DECIMAL(12, 2)` vs `FLOAT`** | Fixed-point decimal storage exact to the paisa vs binary approximations where `0.1 + 0.2 = 0.30000000000000004`. | Ensures ₹10,000 invoices never leak rounding paise in PostgreSQL. |
| **Pessimistic Row Lock (`FOR UPDATE`)** | SQL lock (`SELECT ... FOR UPDATE`) telling Postgres: *"Lock this ONE student fee row while Transaction A pays; make concurrent Transaction B wait in line until A commits."* | Stops double-spend/overpayment when a parent's UPI webhook and a desk cashier submit payment for the same fee at the exact same millisecond. |
| **Idempotency** | Property where repeating the exact same request 5 times produces the exact same outcome as running it once. | Razorpay may retry webhooks and offline devices may retry syncs — unique `(channel, refNumber)` and offline `local_id` UUID ensure zero double charges! |
| **HMAC-SHA256 and `timingSafeEqual`** | Cryptographic seal proved using a shared secret (`RAZORPAY_WEBHOOK_SECRET`) over exact raw HTTP request bytes, compared in constant time. | Proves a `/api/webhooks/razorpay` request actually came from Razorpay (not an attacker using `curl`), while blocking timing side-channel guesses. |
| **GST Inclusive Back-Calculation** | Indian consumer law (*Legal Metrology* / NCDRC): sticker price already *includes* tax. Formula: `tax = total * rate / (100 + rate)`. | For an 18% GST ₹118 uniform, tax = `₹18` and base = `₹100` (NOT ₹118 + 18%!). Tuition is `exempt` (0%). Tax snapshot freezes onto `Receipt` permanently. |
| **Income Tax Section 80C** | Indian tax deduction allowing parents to deduct school tuition fees up to ₹1,50,000/year (excluding uniform/bus/penalties). | Finora filters `posted` `tuition` payments inside Apr 1 – Mar 31 financial year and issues a Sec 80C certificate. |
| **CSV Formula Injection and XML Escaping** | Malicious names like `=CMD|...` or `Rohan & Meera <Test>` corrupt Excel sheets or Tally XML parsers if exported unescaped. | `csvCell()` prefixes formula triggers with `'` and `escapeXml()` converts `& < > " '` cleanly. |

#### Category 5 Offline PWA AI and Resilience

| Term | Plain-English Meaning | Why Finora Needs It |
|---|---|---|
| **PWA and Service Worker (`sw.js`)** | Web app installable on iOS/Android home screens with a background browser script caching UI shell assets. | Lets parents & clerks install Finora cleanly and still open the desk entry form during Wi-Fi outages (`network-only` for API/auth so stale money never caches!). |
| **IndexedDB** | Asynchronous NoSQL database built inside modern browsers (far larger & safer than `localStorage`). | Stores offline cash/cheque queue entries (`offlineQueue.ts`) with UUID `local_id` until connectivity returns. UPI is blocked offline! |
| **VAPID Web Push** | Standard browser push notifications signed with free self-generated ECDSA cryptographic keys (`web-push`), zero SMS/WhatsApp provider cost. | Fires instant post-commit alerts when payments settle, cheques bounce, anomalies trigger, or offline sync conflicts need human review. |
| **Deterministic Rule Engine vs Probabilistic LLM** | Rules (`packages/rules`) run strict repeatable math; Gemini AI (`packages/ai`) predicts human language text. | Rules compute balances, anomalies, risk scores, and tiers. AI only narrates, drafts, extracts staging OCR, or calls read-only tools. |
| **Tool Whitelist & Confirm Gate** | Hardcoded TypeScript array of allowed read-only functions (`*_COPILOT_WHITELIST`), plus staging table `OcrStaging(confirmed: false)`. | Stops prompt-injected users from making Copilot trigger `applyWaiver` or `recordPayment`, and stops OCR glitches from posting money unverified. |
| **Five-State UI Union** | Mandatory client data state contract: `idle -> loading -> synced | stale | conflict`. | Stops Realtime drops or unsynced offline queues from silently looking "Up to Date" (`synced`). |

---

### 1B Finora Six Non Negotiable Governing Principles

| Number | Principle | Core Rule | Verified Enforcement Files |
|---|---|---|---|
| **1** | **Rule Engine Decides, AI Only Narrates** | Deterministic math calculates balances, risk, anomalies, and tiers; AI never writes payments or invents missing OCR numbers. | [feeComputation.ts](./packages/rules/src/feeComputation.ts) · [defaulterScore.ts](./packages/rules/src/defaulterScore.ts) · [processOcrUpload.ts](./packages/ai/src/processOcrUpload.ts) |
| **2** | **Every Override, Reversal, Exit, and Export Requires Reason and Audit** | Non-empty human reason + server-verified `actorId` written to `AuditLog` on waivers, penalties, bounces, reversals, conflicts, exits, and exports. | [ledger.ts](./apps/web/src/app/actions/ledger.ts) · [students.ts](./apps/web/src/app/actions/students.ts) · [reports.ts](./apps/web/src/app/actions/reports.ts) |
| **3** | **Human in the Loop Dispatch** *(3 named exceptions)* | Reminders queue as `logged` until admin clicks Mark Sent (`whatsapp`/`sms` become `simulated_sent`). Exceptions: VAPID Push, Parent OTP Auth, Phase 15 Resend email inside `markReminderSent`. | [reminders.ts](./apps/web/src/app/actions/reminders.ts) · [defaulters.ts](./apps/web/src/app/actions/defaulters.ts) · [push.ts](./apps/web/src/app/actions/push.ts) |
| **4** | **Strict Multi-Tenant and Family Isolation** | Session guards + PostgreSQL RLS + `GuardianOf` DB ownership checks block cross-school and cross-family reads/writes (IDOR). | [require-session.ts](./apps/web/src/lib/require-session.ts) · [parents.ts](./apps/web/src/app/actions/parents.ts) · [20261205000001_fix_rls_role_guard](./packages/db/prisma/migrations/20261205000001_fix_rls_role_guard/migration.sql) |
| **5** | **Offline Entries Stay Honest Until Server Confirms** | Cash/cheque only in IndexedDB (`UPI` rejected); excluded from dashboard totals until synced; stale overpayments escalate to `OfflineSyncConflict`. | [offlineQueue.ts](./apps/web/src/lib/offlineQueue.ts) · [offlineSync.ts](./apps/web/src/app/actions/offlineSync.ts) · [FiveStateRenderer.tsx](./apps/web/src/components/FiveStateRenderer.tsx) |
| **6** | **Admin-Provisioned Parents Only (`shouldCreateUser: false`)** | No stranger can self-signup via OTP. Admins create `User + ParentLink + GuardianOf`; Parent login requires `shouldCreateUser: false`. | [parents.ts](./apps/web/src/app/actions/parents.ts) · [Parent Login page.tsx](./apps/web/src/app/parent/login/page.tsx) |

---

### 1C Complete 196 File Repository Atlas

Every single non-ignored, non-`.env`, non-`build_history` file in the repository (`196` total), cleanly formatted one file per item with valid workspace-relative links:

#### Group A Root Configs Guides Scripts and Archive 18 Files

| File Link | Purpose |
|---|---|
| [package.json](./package.json) | Root workspace manifest, Turbo scripts, DB script shortcuts |
| [pnpm-workspace.yaml](./pnpm-workspace.yaml) | Declares workspace folders (`apps/*`, `packages/*`) |
| [turbo.json](./turbo.json) | Turborepo DAG build pipeline and cache inputs |
| [tsconfig.base.json](./tsconfig.base.json) | Shared strict TypeScript compiler settings |
| [.gitignore](./.gitignore) | Ignores `node_modules`, `.next`, `.env*`, `.turbo`, `dist`, `*.zip` |
| [.env.example](./.env.example) | Blueprint of all 14 environment variables |
| [.vscode/settings.json](./.vscode/settings.json) | Silences Tailwind CSS unknown at-rule lint warnings |
| [AGENTS.md](./AGENTS.md) | Master agent instruction contract pointing to `docs/AI_INSTRUCTIONS.md` |
| [README.md](./README.md) | Project overview, setup, team workflow, architecture summary |
| [SESSION_PROMPTS.md](./SESSION_PROMPTS.md) | Pre-scoped implementation prompts for Sessions 1–6 |
| [audit_report.md](./audit_report.md) | Historical codebase audit checklist & remediation tracker |
| [demo_presentation_guide.md](./demo_presentation_guide.md) | Live demo walkthrough playbook |
| [master_feature_inventory.md](./master_feature_inventory.md) | Traceability table from features to files and tables |
| [refactor.js](./refactor.js) | One-off Node.js codemod migrating dark slate CSS classes to light semantic variables |
| [refactor.ps1](./refactor.ps1) | PowerShell helper for semantic CSS theme migration |
| [test-ledger.ts](./test-ledger.ts) | CLI smoke script verifying `getLedgerSnapshot("demo-school-id")` |
| [Finora_source.zip](./Finora_source.zip) | Packaged source snapshot zip archive |
| [scripts/create-bucket.js](./scripts/create-bucket.js) | Provisions public 10MB `receipts` bucket in Supabase Storage |

#### Group B Documentation Blueprints 19 Files

| File Link | Specification Focus |
|---|---|
| [docs/AI_INSTRUCTIONS.md](./docs/AI_INSTRUCTIONS.md) | Mandatory operating rules & cross-session edit permissions |
| [docs/BUILD_LOGGING_PROTOCOL.md](./docs/BUILD_LOGGING_PROTOCOL.md) | Build history logging rules (`build_history/`) |
| [docs/templates/log_schema.md](./docs/templates/log_schema.md) | Template for feature logs |
| [docs/project_overview.md](./docs/project_overview.md) | Vision, Indian K-12 problem, 6 Governing Principles |
| [docs/product_requirements.md](./docs/product_requirements.md) | Functional requirements `FR-1` to `FR-47` & `NFR-1` to `NFR-8` |
| [docs/business_rules.md](./docs/business_rules.md) | Risk weights (`2/15/30`), reminder tiers, Resend email, VAPID push, GST law research |
| [docs/financial_engine.md](./docs/financial_engine.md) | Concurrency row locks, derived accounting, off-by-one trap, inclusive GST math |
| [docs/database_design.md](./docs/database_design.md) | Logical schema & constraints specification for all 18 models |
| [docs/api_specification.md](./docs/api_specification.md) | Server Action & webhook API contracts |
| [docs/security.md](./docs/security.md) | Threat model, HMAC, RLS, AI firewall, secret rotation, honest known gaps |
| [docs/system_architecture.md](./docs/system_architecture.md) | Tech stack, TanStack 5-state union, Supabase pooler/Realtime, integration contracts |
| [docs/design_system.md](./docs/design_system.md) | Ink & Paper theme, glassmorphism fallback, tabular numerals |
| [docs/ui_ux_specification.md](./docs/ui_ux_specification.md) | Screen-by-screen Admin & Parent UI requirements |
| [docs/user_flows.md](./docs/user_flows.md) | Workflows `A` through `M` + Cross-Workflow Dependency Table |
| [docs/implementation_plan.md](./docs/implementation_plan.md) | Six-session build sequence and exit checkpoints |
| [docs/testing_strategy.md](./docs/testing_strategy.md) | Per-session correctness and security test targets |
| [docs/decision_log.md](./docs/decision_log.md) | Phases 1–15 Architecture Decision Records (ADRs) |
| [docs/demo_presentation_guide.md](./docs/demo_presentation_guide.md) | Mirror copy of root presentation guide (verified identical SHA256) |
| [docs/master_feature_inventory.md](./docs/master_feature_inventory.md) | Mirror copy of root feature inventory (verified identical SHA256) |

#### Group C Shared Workspace Packages 40 Files

**Database Package (`packages/db/` — 12 files):**
- [packages/db/package.json](./packages/db/package.json) — `@smart-school/db` package scripts and `@prisma/client` / `pg` dependencies
- [packages/db/src/index.ts](./packages/db/src/index.ts) — Global Prisma singleton + 30s `.unref()` PgBouncer keepalive ping
- [packages/db/apply-rls.mjs](./packages/db/apply-rls.mjs) — Dollar-quote-aware (`$$`) Postgres RLS SQL executor
- [packages/db/prisma/schema.prisma](./packages/db/prisma/schema.prisma) — Canonical schema: 9 enums + 18 models
- [packages/db/prisma/seed.ts](./packages/db/prisma/seed.ts) — Full demo school, admin, webhook user, parents, fee types, 20 students, audits seeder
- [packages/db/prisma/create-demo-parent.ts](./packages/db/prisma/create-demo-parent.ts) — Focused helper ensuring demo parent & links exist
- [packages/db/prisma/migrations/migration_lock.toml](./packages/db/prisma/migrations/migration_lock.toml) — Locks PostgreSQL provider
- [packages/db/prisma/migrations/20260715151058_init/migration.sql](./packages/db/prisma/migrations/20260715151058_init/migration.sql) — Initial DDL for tables, enums, FKs
- [packages/db/prisma/migrations/20260723135754_session4_push_ocr_reminders/migration.sql](./packages/db/prisma/migrations/20260723135754_session4_push_ocr_reminders/migration.sql) — Adds Push, OCR staging & email reminder fields
- [packages/db/prisma/migrations/20260726000000_constraints_and_indexes/migration.sql](./packages/db/prisma/migrations/20260726000000_constraints_and_indexes/migration.sql) — SQL `CHECK (amount > 0)`, non-empty reason checks, UPI partial unique index, lookup indexes
- [packages/db/prisma/migrations/20260727000001_enable_rls_policies/migration.sql](./packages/db/prisma/migrations/20260727000001_enable_rls_policies/migration.sql) — Initial Postgres Row-Level Security policies
- [packages/db/prisma/migrations/20261205000001_fix_rls_role_guard/migration.sql](./packages/db/prisma/migrations/20261205000001_fix_rls_role_guard/migration.sql) — Security patch adding explicit `role = 'admin'` & `guardian_of` RLS checks

**Rules Engine (`packages/rules/` — 10 files):**
- [packages/rules/package.json](./packages/rules/package.json) — `@smart-school/rules` zero-IO pure domain package
- [packages/rules/src/index.ts](./packages/rules/src/index.ts) — Barrel exports for all rules modules
- [packages/rules/src/config.ts](./packages/rules/src/config.ts) — `RISK_CONFIG` constants (`2/15/30`, thresholds `60/30`, `5min`, `5d`) & `scoreToRiskLevel`
- [packages/rules/src/feeComputation.ts](./packages/rules/src/feeComputation.ts) — `calculateAmountPaid`, `calculateWaivedAmount`, `calculateRemainingBalance`, `derivePaymentStatus`
- [packages/rules/src/anomaly.ts](./packages/rules/src/anomaly.ts) — `round2` precision & `detectAnomaly`
- [packages/rules/src/duplicateRef.ts](./packages/rules/src/duplicateRef.ts) — `detectDuplicateRef` same-channel duplicate check
- [packages/rules/src/defaulterScore.ts](./packages/rules/src/defaulterScore.ts) — `computeDefaulterScore` 3-factor deterministic scorer
- [packages/rules/src/reminderTrigger.ts](./packages/rules/src/reminderTrigger.ts) — `evaluateReminderTrigger` Tier 1/2/3 evaluator + legacy day normalization
- [packages/rules/src/__tests__/duplicateRef.test.ts](./packages/rules/src/__tests__/duplicateRef.test.ts) — 7 pure Vitest tests for duplicate reference logic
- [packages/rules/src/__tests__/transactionConstraints.test.ts](./packages/rules/src/__tests__/transactionConstraints.test.ts) — 3 DB constraint specification placeholders (requires live Postgres)

**Payments Gateway Package (`packages/payments/` — 3 files):**
- [packages/payments/package.json](./packages/payments/package.json) — `@smart-school/payments` package manifest
- [packages/payments/src/index.ts](./packages/payments/src/index.ts) — Barrel exports for Razorpay client helpers
- [packages/payments/src/razorpay.ts](./packages/payments/src/razorpay.ts) — `initiateUpiSandboxPayment`, `verifyRazorpayWebhookSignature` (`timingSafeEqual`), `getMissedUpiPaymentData`

**AI & Bank Match Package (`packages/ai/` — 15 files):**
- [packages/ai/package.json](./packages/ai/package.json) — `@smart-school/ai` package manifest (zero Prisma dependency!)
- [packages/ai/src/index.ts](./packages/ai/src/index.ts) — Barrel exports for Gemini client, AI features & Copilot whitelists
- [packages/ai/src/geminiClient.ts](./packages/ai/src/geminiClient.ts) — `generateContent` wrapper with 15s timeout & `gemini-3.5-flash-lite` default
- [packages/ai/src/narrateAnomaly.ts](./packages/ai/src/narrateAnomaly.ts) — Plain-English discrepancy explanation writer
- [packages/ai/src/narrateDefaulterInsight.ts](./packages/ai/src/narrateDefaulterInsight.ts) — Empathetic summary over computed risk scores
- [packages/ai/src/answerDashboardQuery.ts](./packages/ai/src/answerDashboardQuery.ts) — Natural-language executive dashboard Q&A
- [packages/ai/src/draftReminderText.ts](./packages/ai/src/draftReminderText.ts) — Tier-aware WhatsApp/SMS/Email reminder copywriter
- [packages/ai/src/processOcrUpload.ts](./packages/ai/src/processOcrUpload.ts) — Gemini Vision extraction degrading strictly to `null`/`"low"` on errors
- [packages/ai/src/generateWeeklyDigest.ts](./packages/ai/src/generateWeeklyDigest.ts) — Weekly fee collection & risk trend digest narrator
- [packages/ai/src/copilotQuery.ts](./packages/ai/src/copilotQuery.ts) — `ADMIN_COPILOT_WHITELIST`, `PARENT_COPILOT_WHITELIST`, Gemini function-calling firewall
- [packages/ai/src/answerHowDoI.ts](./packages/ai/src/answerHowDoI.ts) — Grounded spec excerpts (`14` admin + `7` parent topics)
- [packages/ai/src/translateText.ts](./packages/ai/src/translateText.ts) — `LANGUAGE_NAME_MAP` & Gemini single/batch translation across 8 languages
- [packages/ai/src/reconcileBankStatement.ts](./packages/ai/src/reconcileBankStatement.ts) — `parseBankStatementText` + 2-Phase UTR/Gemini bank reconciliation engine
- [packages/ai/src/__tests__/copilotAlignment.test.ts](./packages/ai/src/__tests__/copilotAlignment.test.ts) — Tests tool/whitelist parity & non-hallucinating OCR outage fallback
- [packages/ai/src/__tests__/reconcileBankStatement.test.ts](./packages/ai/src/__tests__/reconcileBankStatement.test.ts) — Tests bank statement CSV parsing, auto-match, and suspense bucket

#### Group D Web Application `apps/web` 119 Files

**Configs, Auth, and App Root Scripts (12 files):**
- [apps/web/package.json](./apps/web/package.json) — Web app manifest (`next@15`, `next-auth@5`, `react-query`, `@react-pdf/renderer`, `resend`, `web-push`, `vitest`)
- [apps/web/next.config.mjs](./apps/web/next.config.mjs) — Transpiles workspace packages & marks `bcryptjs` / `@react-pdf/renderer` external
- [apps/web/next-env.d.ts](./apps/web/next-env.d.ts) — Next.js generated TypeScript ambient declarations
- [apps/web/tsconfig.json](./apps/web/tsconfig.json) — Web TS config extending root + `@/*` path alias
- [apps/web/tsconfig.tsbuildinfo](./apps/web/tsconfig.tsbuildinfo) — Incremental TypeScript build cache artifact
- [apps/web/tailwind.config.ts](./apps/web/tailwind.config.ts) — Semantic design tokens for light-paper UI
- [apps/web/postcss.config.mjs](./apps/web/postcss.config.mjs) — PostCSS Tailwind + Autoprefixer setup
- [apps/web/vitest.config.ts](./apps/web/vitest.config.ts) — Vitest config with `@/auth` mock alias + `"use server"` stripper plugin
- [apps/web/auth.ts](./apps/web/auth.ts) — NextAuth v5 JWT dual providers (`admin-credentials`, `parent-otp`) with Edge-safe lazy DB import
- [apps/web/middleware.ts](./apps/web/middleware.ts) — Edge middleware isolating `/admin/*` vs `/parent/*` and bypassing `/api/webhooks/`
- [apps/web/create-bucket.js](./apps/web/create-bucket.js) — Provisions both `receipts` and `reports` Supabase Storage buckets
- [apps/web/seed-receipts.js](./apps/web/seed-receipts.js) — Standalone PDF binary generator + storage seeder for historical posted transactions

**Public PWA Assets (4 files):**
- [apps/web/public/manifest.json](./apps/web/public/manifest.json) — Installable PWA web app manifest
- [apps/web/public/sw.js](./apps/web/public/sw.js) — Service Worker static shell cache, network-only APIs, push/click handlers
- [apps/web/public/icon-192x192.png](./apps/web/public/icon-192x192.png) — 192px PWA app icon binary
- [apps/web/public/icon-512x512.png](./apps/web/public/icon-512x512.png) — 512px PWA splash icon binary

**App Shell & API Endpoints (6 files):**
- [apps/web/src/globals.css](./apps/web/src/globals.css) — CSS theme variables, tabular numerals, glassmorphism fallback
- [apps/web/src/app/layout.tsx](./apps/web/src/app/layout.tsx) — Root HTML layout loading Google Fonts, PWA meta, Providers, Service Worker
- [apps/web/src/app/Providers.tsx](./apps/web/src/app/Providers.tsx) — `SessionProvider` + TanStack `QueryClientProvider`
- [apps/web/src/app/page.tsx](./apps/web/src/app/page.tsx) — Flagship interactive product landing showcase (`914` lines)
- NextAuth catch-all route (`apps/web/src/app/api/auth/[...nextauth]/route.ts`) — [open route.ts](./apps/web/src/app/api/auth/%5B...nextauth%5D/route.ts)
- [apps/web/src/app/api/webhooks/razorpay/route.ts](./apps/web/src/app/api/webhooks/razorpay/route.ts) — Raw-body HMAC-SHA256 verified Razorpay webhook endpoint

**Server Actions (13 files):**
- [apps/web/src/app/actions/ledger.ts](./apps/web/src/app/actions/ledger.ts) — `recordPaymentInternal`, `SELECT ... FOR UPDATE`, waivers, penalties, cheque bounce/clear, reversal, anomaly resolution, `getLedgerSnapshot`
- [apps/web/src/app/actions/fees.ts](./apps/web/src/app/actions/fees.ts) — FeeType CRUD, soft deactivation, single & bulk class fee assignments
- [apps/web/src/app/actions/offlineSync.ts](./apps/web/src/app/actions/offlineSync.ts) — Offline replay, school-wide `OfflineSyncConflict` escalation & resolution
- [apps/web/src/app/actions/payments.ts](./apps/web/src/app/actions/payments.ts) — Admin `initiateUpiPayment` & `reconcileMissedUpiPayment`
- [apps/web/src/app/actions/push.ts](./apps/web/src/app/actions/push.ts) — VAPID push subscription management & auto-pruning 404/410 non-blocking sender
- [apps/web/src/app/actions/bankReconciliation.ts](./apps/web/src/app/actions/bankReconciliation.ts) — `runBankReconciliation` & human-confirmed `confirmBankMatch`
- [apps/web/src/app/actions/students.ts](./apps/web/src/app/actions/students.ts) — Single student create, partial-batch bulk CSV import, exit status (`write_off` vs `carry_forward`), 360 profile
- [apps/web/src/app/actions/parents.ts](./apps/web/src/app/actions/parents.ts) — Parent provisioning, admin guardian links, IDOR-hardened child dues, `payDueViaUpi`, history, Sec 80C tax cert
- [apps/web/src/app/actions/receipts.ts](./apps/web/src/app/actions/receipts.ts) — Inclusive GST back-calculation, 3-phase non-locking `@react-pdf/renderer` receipts, Sec 80C helper
- [apps/web/src/app/actions/defaulters.ts](./apps/web/src/app/actions/defaulters.ts) — Active-only risk scoring & daily/manual reminder queuing
- [apps/web/src/app/actions/reminders.ts](./apps/web/src/app/actions/reminders.ts) — Stale-due flagging, simulated WhatsApp/SMS & Resend real email dispatch inside `markReminderSent`
- [apps/web/src/app/actions/reports.ts](./apps/web/src/app/actions/reports.ts) — CSV (formula-safe), PDF reports & Tally Prime XML export (`escapeXml`) + `AuditLog`
- [apps/web/src/app/actions/ai.ts](./apps/web/src/app/actions/ai.ts) — Rate-limited AI server actions, `OcrStaging confirmed:false` flow, role-scoped `copilotQueryAction`

**Admin Pages (20 files):**
- [apps/web/src/app/admin/layout.tsx](./apps/web/src/app/admin/layout.tsx) — Admin shell, sidebar, Offline badge, Soundbox, iOS banner, Admin Copilot
- [apps/web/src/app/admin/page.tsx](./apps/web/src/app/admin/page.tsx) — Redirects to `/admin/dashboard`
- [apps/web/src/app/admin/login/page.tsx](./apps/web/src/app/admin/login/page.tsx) — Admin email + password NextAuth login
- [apps/web/src/app/admin/dashboard/page.tsx](./apps/web/src/app/admin/dashboard/page.tsx) — SSR KPI & risk loader for Dashboard
- [apps/web/src/app/admin/dashboard/DashboardClient.tsx](./apps/web/src/app/admin/dashboard/DashboardClient.tsx) — Live Realtime + TanStack 5-state interactive dashboard + Scenario Switcher
- [apps/web/src/app/admin/defaulters/page.tsx](./apps/web/src/app/admin/defaulters/page.tsx) — Active risk-sorted Defaulters view + rule reason fallback
- [apps/web/src/app/admin/ledger/page.tsx](./apps/web/src/app/admin/ledger/page.tsx) — Master Ledger, Pending Cheques, Anomalies, Bank Match, Offline Entry & OCR tabs
- [apps/web/src/app/admin/ledger/TransactionActionsModal.tsx](./apps/web/src/app/admin/ledger/TransactionActionsModal.tsx) — Waiver, Penalty, Cheque Clear/Bounce & Reversal modal enforcing reasons
- [apps/web/src/app/admin/ocr/page.tsx](./apps/web/src/app/admin/ocr/page.tsx) — Dedicated 2-stage Cheque/Slip OCR confirmation workflow
- [apps/web/src/app/admin/offline-sync/page.tsx](./apps/web/src/app/admin/offline-sync/page.tsx) — IndexedDB queue viewer, iOS-first Sync Now button, school conflict resolver
- [apps/web/src/app/admin/parents/page.tsx](./apps/web/src/app/admin/parents/page.tsx) — Admin parent account directory & multi-child linking
- [apps/web/src/app/admin/receipts/page.tsx](./apps/web/src/app/admin/receipts/page.tsx) — GST receipts browser with A4/Thermal toggle
- [apps/web/src/app/admin/reminders/page.tsx](./apps/web/src/app/admin/reminders/page.tsx) — Reminders queue with editable draft, stale warning, missing-email alert & Resend status
- [apps/web/src/app/admin/reports/page.tsx](./apps/web/src/app/admin/reports/page.tsx) — Date-range CSV, PDF & Tally XML exporter with Audit Log notice
- [apps/web/src/app/admin/settings/page.tsx](./apps/web/src/app/admin/settings/page.tsx) — Fee Schema GST config & Admin Web Push opt-in
- [apps/web/src/app/admin/students/page.tsx](./apps/web/src/app/admin/students/page.tsx) — Student Directory, Bulk CSV import, Bulk fee assignment, Exit workflow
- [apps/web/src/app/admin/students/StudentModals.tsx](./apps/web/src/app/admin/students/StudentModals.tsx) — Modals for create student, CSV bulk upload, fee assign & status exit
- Student Profile SSR (`apps/web/src/app/admin/students/[id]/page.tsx`) — [open page.tsx](./apps/web/src/app/admin/students/%5Bid%5D/page.tsx)
- Student Payment Modal (`apps/web/src/app/admin/students/[id]/RecordPaymentModal.tsx`) — [open RecordPaymentModal.tsx](./apps/web/src/app/admin/students/%5Bid%5D/RecordPaymentModal.tsx)
- Student Profile UI (`apps/web/src/app/admin/students/[id]/StudentProfileClient.tsx`) — [open StudentProfileClient.tsx](./apps/web/src/app/admin/students/%5Bid%5D/StudentProfileClient.tsx)

**Parent Pages (9 files):**
- [apps/web/src/app/parent/layout.tsx](./apps/web/src/app/parent/layout.tsx) — Mobile-first parent shell, bottom tabs, persistent 8-language switcher, iOS banner
- [apps/web/src/app/parent/page.tsx](./apps/web/src/app/parent/page.tsx) — Redirects to `/parent/dues`
- [apps/web/src/app/parent/login/page.tsx](./apps/web/src/app/parent/login/page.tsx) — Phone SMS OTP + standing Email OTP login enforcing `shouldCreateUser: false` & 60s cooldown
- [apps/web/src/app/parent/cockpit/page.tsx](./apps/web/src/app/parent/cockpit/page.tsx) — Unified multi-child household summary cockpit
- [apps/web/src/app/parent/dues/page.tsx](./apps/web/src/app/parent/dues/page.tsx) — Parent home: child dues (no selector rendered for 1 child!), partial pay & 80C download
- [apps/web/src/app/parent/history/page.tsx](./apps/web/src/app/parent/history/page.tsx) — Payment history, live GST receipts & Sec 80C tax certificate download
- [apps/web/src/app/parent/copilot/page.tsx](./apps/web/src/app/parent/copilot/page.tsx) — Parent-whitelisted multilingual AI assistant page
- [apps/web/src/app/parent/pay/page.tsx](./apps/web/src/app/parent/pay/page.tsx) — Partial/full UPI sandbox checkout with explicit overdue balance warning & chime
- [apps/web/src/app/parent/settings/page.tsx](./apps/web/src/app/parent/settings/page.tsx) — Language preference, Payment Confirmation Push toggle & family profile

**Shared Client/Server Libraries (`src/lib/` — 15 files):**
- [apps/web/src/lib/require-session.ts](./apps/web/src/lib/require-session.ts) — `AuthSessionError`, `requireAdminSession`, `requireAdminForSchool`, `requireParentSession`
- [apps/web/src/lib/rateLimit.ts](./apps/web/src/lib/rateLimit.ts) — Fixed-window in-memory `Map` limiter protecting OCR/AI/Reports
- [apps/web/src/lib/demo-mode.ts](./apps/web/src/lib/demo-mode.ts) — `isDemoMode` & `DEMO_SCHOOL_ID` constant
- [apps/web/src/lib/school-context.ts](./apps/web/src/lib/school-context.ts) — School ID resolver helper
- [apps/web/src/lib/supabase.ts](./apps/web/src/lib/supabase.ts) — Shared Supabase JS client
- [apps/web/src/lib/supabase-client.ts](./apps/web/src/lib/supabase-client.ts) — Browser anon Supabase client (OTP & Realtime)
- [apps/web/src/lib/supabase-admin.ts](./apps/web/src/lib/supabase-admin.ts) — Server-only Service Role Supabase admin client (Storage & Auth verification)
- [apps/web/src/lib/offlineQueue.ts](./apps/web/src/lib/offlineQueue.ts) — IndexedDB queue enforcing cash/cheque-only rule & UUID `local_id`
- [apps/web/src/lib/queryClient.ts](./apps/web/src/lib/queryClient.ts) — TanStack Query v5 `QueryClient` singleton
- [apps/web/src/lib/useDataState.ts](./apps/web/src/lib/useDataState.ts) — Derives strict `idle | loading | synced | stale | conflict` state union
- [apps/web/src/lib/soundbox.ts](./apps/web/src/lib/soundbox.ts) — Bilingual TTS & Web Audio payment announcement engine
- [apps/web/src/lib/playTactileSound.ts](./apps/web/src/lib/playTactileSound.ts) — Zero-asset Web Audio tactile micro-feedback synthesizer
- [apps/web/src/lib/upiQr.ts](./apps/web/src/lib/upiQr.ts) — Client `upi://pay` intent URI & inline SVG QR helper
- [apps/web/src/lib/whatsapp.ts](./apps/web/src/lib/whatsapp.ts) — `sanitizePhone` + manual `https://wa.me` deep-link builders
- [apps/web/src/lib/demo-data.ts](./apps/web/src/lib/demo-data.ts) — Offline/disconnected fallback demo ledger snapshot

**UI Components (`src/components/` — 23 files):**
- [apps/web/src/components/BankReconciliationTab.tsx](./apps/web/src/components/BankReconciliationTab.tsx) — 3-column NEFT/IMPS bank match board
- [apps/web/src/components/ChannelBarChart.tsx](./apps/web/src/components/ChannelBarChart.tsx) — Recharts channel revenue bar graph
- [apps/web/src/components/CopilotWidget.tsx](./apps/web/src/components/CopilotWidget.tsx) — Floating session-only AI Copilot drawer with deep links
- [apps/web/src/components/DemoScenarioSwitcher.tsx](./apps/web/src/components/DemoScenarioSwitcher.tsx) — Live demo KPI scenario switcher
- [apps/web/src/components/FiveStateRenderer.tsx](./apps/web/src/components/FiveStateRenderer.tsx) — Enforces deterministic `idle/loading/synced/stale/conflict` UI states
- [apps/web/src/components/GlassCard.tsx](./apps/web/src/components/GlassCard.tsx) — Glassmorphic surface with solid fallback
- [apps/web/src/components/I18nProvider.tsx](./apps/web/src/components/I18nProvider.tsx) — Multi-language React Context with English fallback
- [apps/web/src/components/IosBanner.tsx](./apps/web/src/components/IosBanner.tsx) — Safari Share -> Add to Home Screen banner
- [apps/web/src/components/LanguageSwitcher.tsx](./apps/web/src/components/LanguageSwitcher.tsx) — 8-language dropdown for Parent portal
- [apps/web/src/components/LedgerKpiHeader.tsx](./apps/web/src/components/LedgerKpiHeader.tsx) — Collected, Outstanding, Pending Cheques, Match %, Anomalies bar
- [apps/web/src/components/MetricCard.tsx](./apps/web/src/components/MetricCard.tsx) — Tabular KPI tile
- [apps/web/src/components/MobileBottomNav.tsx](./apps/web/src/components/MobileBottomNav.tsx) — Mobile parent bottom tab bar
- [apps/web/src/components/OfflineSyncStatusBadge.tsx](./apps/web/src/components/OfflineSyncStatusBadge.tsx) — Online/offline + queued/conflict pill badge
- [apps/web/src/components/ParentOnboardingModal.tsx](./apps/web/src/components/ParentOnboardingModal.tsx) — E.164 & multi-child admin provisioning modal
- [apps/web/src/components/PosReceiptModal.tsx](./apps/web/src/components/PosReceiptModal.tsx) — Dual 80mm POS & A4 GST receipt preview modal
- [apps/web/src/components/PushSettingsToggle.tsx](./apps/web/src/components/PushSettingsToggle.tsx) — Browser Push permission & VAPID subscriber
- [apps/web/src/components/QuickActionButton.tsx](./apps/web/src/components/QuickActionButton.tsx) — Tactile shortcut button
- [apps/web/src/components/ReceiptPdf.tsx](./apps/web/src/components/ReceiptPdf.tsx) — `@react-pdf/renderer` A4 & Thermal PDF generator
- [apps/web/src/components/ReconciliationReportPdf.tsx](./apps/web/src/components/ReconciliationReportPdf.tsx) — `@react-pdf/renderer` formal accounting report PDF
- [apps/web/src/components/RiskBadge.tsx](./apps/web/src/components/RiskBadge.tsx) — Admin-only `HIGH` / `MEDIUM` / `LOW` risk pill
- [apps/web/src/components/SoundboxToggle.tsx](./apps/web/src/components/SoundboxToggle.tsx) — Soundbox voice alert toggle
- [apps/web/src/components/StatusBadge.tsx](./apps/web/src/components/StatusBadge.tsx) — Consistent fee & reconciliation status pill across both portals
- [apps/web/src/components/TransactionInspectorDrawer.tsx](./apps/web/src/components/TransactionInspectorDrawer.tsx) — Slide-over GST, reference & Audit Trail inspector

**Localization Dictionaries (`src/i18n/` — 8 files):**
- [apps/web/src/i18n/en.json](./apps/web/src/i18n/en.json) — English (`9` top groups, `92` keys)
- [apps/web/src/i18n/hi.json](./apps/web/src/i18n/hi.json) — Hindi (`9` top groups, `92` keys)
- [apps/web/src/i18n/bn.json](./apps/web/src/i18n/bn.json) — Bengali (`6` core groups, `46` keys)
- [apps/web/src/i18n/gu.json](./apps/web/src/i18n/gu.json) — Gujarati (`6` core groups, `46` keys)
- [apps/web/src/i18n/kn.json](./apps/web/src/i18n/kn.json) — Kannada (`6` core groups, `46` keys)
- [apps/web/src/i18n/mr.json](./apps/web/src/i18n/mr.json) — Marathi (`6` core groups, `46` keys)
- [apps/web/src/i18n/ta.json](./apps/web/src/i18n/ta.json) — Tamil (`6` core groups, `46` keys)
- [apps/web/src/i18n/te.json](./apps/web/src/i18n/te.json) — Telugu (`6` core groups, `46` keys)

**Web Test & Mock Suite (9 files):**
- [apps/web/tests/auth-mock.ts](./apps/web/tests/auth-mock.ts) — Shared NextAuth Vitest alias stub
- [apps/web/src/__tests__/reconciliation.test.ts](./apps/web/src/__tests__/reconciliation.test.ts) — 10 tests (cheque initial state, off-by-one trap, UPI idempotency, bounce audit, conflict reason)
- [apps/web/src/__tests__/studentDirectory.test.ts](./apps/web/src/__tests__/studentDirectory.test.ts) — 5 tests (bulk partial failure, idempotent CSV re-run, exit balance disposition)
- [apps/web/src/__tests__/waiverPenaltyAudit.test.ts](./apps/web/src/__tests__/waiverPenaltyAudit.test.ts) — 5 tests (mandatory waiver/penalty reason, approver & AuditLog)
- [apps/web/tests/session3.test.ts](./apps/web/tests/session3.test.ts) — 8 tests (risk formula, non-blocking push, UPI offline block, sync conflict, active-only defaulters)
- [apps/web/tests/session4.test.ts](./apps/web/tests/session4.test.ts) — 10 tests (async AI narration, OCR `confirmed:false` gate, static Copilot write-ban)
- [apps/web/tests/session5.test.ts](./apps/web/tests/session5.test.ts) — 8 tests (parent E.164 provisioning, duplicate phone check, `payDueViaUpi` bounds, Parent whitelist ban)
- [apps/web/tests/session6.test.ts](./apps/web/tests/session6.test.ts) — 6 tests (inclusive GST 18% back-calculation, fixed-window rate limiter, report audit log, email vs missing email vs simulated WhatsApp)
- [apps/web/tests/securityAndBugfixes.test.ts](./apps/web/tests/securityAndBugfixes.test.ts) — 13 regression security & AuthZ hardening tests

---

## Part 2 Component 1 Monorepo Build System Scripts and Docs

Think of Finora's codebase like a commercial bank building with **locked security vaults**: you do **not** keep cash counters, tax law calculators, database drivers, and AI chatbots mixed in one giant folder. If an AI file accidentally imports the database client directly, a future bug in AI code could corrupt accounting data.

Instead, Finora splits code into **four isolated packages (`packages/*`)** and **one web application (`apps/web`)**, wired together by `pnpm` and `Turborepo`.

---

### 2A Monorepo Diagrams Step by Step then Final

#### Step 2.1 Sub-Diagram Package Firewall Boundaries
First, look at the **compile-time boundary** between shared packages:

```mermaid
flowchart LR
    R["@smart-school/rules (Zero Network, Zero DB)"]
    P["@smart-school/payments (Razorpay + HMAC Only)"]
    A["@smart-school/ai (Gemini + Whitelists, Zero DB)"]
    D["@smart-school/db (Prisma + Postgres Only)"]
    R ~~~ P ~~~ A ~~~ D
```

**Diagram Explanation:**
- Notice the invisible spacers (`~~~`) with **zero arrows** between `rules`, `payments`, `ai`, and `db`.
- Because `@smart-school/rules` has zero imports from Prisma, Razorpay, or Gemini, we can test deterministic rupee math in `<1ms` without running Postgres or internet mocks.
- `@smart-school/ai` has zero database driver imports, making it impossible for prompt helpers to bypass authentication and run raw SQL queries directly.

#### Step 2.2 Sub-Diagram How pnpm and Turborepo Build Order Work
Next, see how running `pnpm build` compiles dependencies cleanly in sequence:

```mermaid
flowchart TB
    TS["tsconfig.base.json (Strict Type Safety)"] -. "inherited by all" .-> PKGS["Build packages/rules, db, payments, ai First"]
    TURBO["turbo.json (dependsOn: ^build)"] --> PKGS
    PKGS -->|"workspace:* symlinks"| WEB["Compile apps/web Next.js 15 App"]
```

**Diagram Explanation:**
- `tsconfig.base.json` feeds strict TypeScript compiler checks into every workspace.
- `turbo.json` specifies `dependsOn: ["^build"]`, telling Turborepo: compile all upstream `packages/*` libraries **first** and cache their hashes in `.turbo/` before building `apps/web`.
- `pnpm-workspace.yaml` wires `workspace:*` local symlinks directly so Next.js imports live workspace TypeScript immediately without publishing npm tarballs.

#### Step 2.3 Sub-Diagram How Environment Secrets and Docs Govern the Repo
Third, notice how configuration contracts and specifications steer code:

```mermaid
flowchart LR
    ENV[".env.example (14 Secret Keys Blueprint)"] -->|"Injected into Node Runtime"| APPS["apps/web + packages/db,payments,ai"]
    DOCS["19 Markdown Specs in docs/"] -. "Governs Schema, Rules and API" .-> APPS
```

**Diagram Explanation:**
- `.env.example` documents all 14 runtime environment variables split into public browser keys (`NEXT_PUBLIC_*`) and server-only secrets (`DATABASE_URL`, `RAZORPAY_*`, `GEMINI_API_KEY`, `RESEND_API_KEY`, `VAPID_PRIVATE_KEY`).
- The 19 Markdown specs in `docs/` serve as the authoritative design contract: engineers cannot rename columns or invent APIs outside `docs/database_design.md` and `docs/api_specification.md`.

#### Final Diagram for Component 1 Complete Monorepo Architecture

Now combine those 3 small steps into **one unified map of Component 1**:

```mermaid
flowchart TB
    subgraph GOVERNANCE["Tooling and Specification Layer"]
        ROOT["package.json + pnpm-workspace.yaml"]
        TURBO["turbo.json (DAG Build Cache)"]
        TSBASE["tsconfig.base.json (strict + noUncheckedIndexedAccess)"]
        ENV[".env.example (Supabase, Razorpay, Gemini, Resend, VAPID)"]
        DOCS["19 Specs in docs/"]
    end

    subgraph PACKAGES["4 Isolated Domain Packages"]
        RULES["@smart-school/rules (Pure Fee/Risk/Anomaly Math)"]
        DB["@smart-school/db (Prisma Singleton + Keepalive + 6 Migrations)"]
        PAY["@smart-school/payments (Razorpay Basic Auth + timingSafeEqual HMAC)"]
        AI["@smart-school/ai (Gemini + Read-Only Copilot + OCR + Bank Match)"]
    end

    subgraph APP["Application Composition Layer"]
        WEB["apps/web (Next.js 15 App Router, Server Actions, Webhooks, PWA)"]
    end

    ROOT --> TURBO
    TSBASE -. "extends" .-> PACKAGES
    TSBASE -. "extends" .-> WEB
    ENV -. "feeds" .-> PACKAGES
    ENV -. "feeds" .-> WEB
    DOCS -. "specifies contracts for" .-> APP
    DOCS -. "specifies contracts for" .-> PACKAGES

    RULES -->|"workspace:*"| WEB
    DB -->|"workspace:*"| WEB
    PAY -->|"workspace:*"| WEB
    AI -->|"workspace:*"| WEB
```

**Diagram Explanation:**
- **Top Layer (`GOVERNANCE`):** Orchestrates monorepo scripts, compiler strictness, secrets injection, and spec alignment.
- **Middle Layer (`PACKAGES`):** Keeps pure financial math (`rules`), database persistence (`db`), gateway crypto (`payments`), and AI prompts (`ai`) in strictly isolated modules.
- **Bottom Layer (`APP`):** `apps/web` is the *only* package allowed to import and compose all four libraries into Next.js pages, Server Actions, and Webhooks.

---

### 2B Root Tooling Configs and Helper Scripts

#### Workspace Manifest and Build Files
- **Root Workspace Manifest** ([package.json](./package.json)): Sets `"name": "smart-school-fintech"`, `"private": true`, `"packageManager": "pnpm@9.15.4"`, `"engines": { "node": ">=20.0.0" }`. Exposes `build`, `dev`, `lint`, and `test` via Turbo plus `db:migrate`, `db:generate`, and `db:seed` delegating straight to `@smart-school/db`.
- **Workspace Declarations** ([pnpm-workspace.yaml](./pnpm-workspace.yaml)): Declares workspace globs (`apps/*`, `packages/*`) so local imports resolve instantaneously without publishing private libraries.
- **Pipeline Configuration** ([turbo.json](./turbo.json)): Configures task pipelines (`build` waits for `^build` and hashes `.env*`; `dev` is uncached persistent; `test` depends on `^build`; `generate`/`migrate`/`seed` set `cache: false` so database changes never skip execution).
- **Strict TypeScript Base** ([tsconfig.base.json](./tsconfig.base.json)): Enables `ES2022`, `NodeNext` modules, `strict`, `noImplicitOverride`, `exactOptionalPropertyTypes`, and **`noUncheckedIndexedAccess: true`** (indexing `arr[i]` types as `T | undefined`, preventing silent `NaN` financial bugs).
- **Git Exclusions** ([.gitignore](./.gitignore)): Blocks commits of `node_modules`, `.next`, `.env`, `.env.local`, `.turbo`, `dist`, `coverage`, `*.log`, `*.zip`, and `audit_report.md`.
- **Environment Blueprint** ([.env.example](./.env.example)): Lists all 14 keys (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL` port `6543`, `DIRECT_URL` port `5432`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `RESEND_API_KEY`, `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `NEXT_PUBLIC_DEMO_SCHOOL_ID`).
- **Editor CSS Rules** ([.vscode/settings.json](./.vscode/settings.json)): Sets `"css.lint.unknownAtRules": "ignore"` for Tailwind v4 CSS directives.

#### Playbooks Archives and Operational Utility Scripts
- **Agent Instructions** ([AGENTS.md](./AGENTS.md)): Coding agent contract pointing directly to `docs/AI_INSTRUCTIONS.md`, `docs/decision_log.md`, and session audit rules.
- **Repository Overview** ([README.md](./README.md)): Developer onboarding guide covering monorepo structure, quickstart, 4-member git branch strategy, and feature ownership.
- **Session Prompt Templates** ([SESSION_PROMPTS.md](./SESSION_PROMPTS.md)): Pre-written build prompts mapping to Sessions 1 through 6.
- **Pre-Build Audit Tracker** ([audit_report.md](./audit_report.md)): Historical checklist logging earlier auth, webhook, and placeholder remediation status.
- **Demo Script** ([demo_presentation_guide.md](./demo_presentation_guide.md)): Live 5-minute demo flow covering Hero landing, Dashboard scenarios, Cheque/Offline/UPI flows, Soundbox, and Copilot.
- **Feature Traceability Matrix** ([master_feature_inventory.md](./master_feature_inventory.md)): Capabilities table mapped to code files and DB tables.
- **Source Package Archive** ([Finora_source.zip](./Finora_source.zip)): Packaged source snapshot archive stored at repo root.
- **Theme Codemods** ([refactor.js](./refactor.js) and [refactor.ps1](./refactor.ps1)): One-off Node.js & PowerShell scripts that migrated hardcoded dark-mode Tailwind classes into semantic "Ink & Paper" variables (`bg-card`, `text-foreground`, `border-border`).
- **Ledger Smoke Script** ([test-ledger.ts](./test-ledger.ts)): Minimal CLI helper running `getLedgerSnapshot("demo-school-id")`.
- **Supabase Bucket Provisioners** ([scripts/create-bucket.js](./scripts/create-bucket.js) and [apps/web/create-bucket.js](./apps/web/create-bucket.js)): Both provision Supabase Storage buckets using `SUPABASE_SERVICE_ROLE_KEY`; the root script initializes the 10MB public `receipts` bucket, while `apps/web/create-bucket.js` provisions both `receipts` and `reports` buckets.
- **Historical Receipt PDF Seeder** ([apps/web/seed-receipts.js](./apps/web/seed-receipts.js)): Standalone CommonJS utility (`getPgClient`, `buildSimplePdf`, `generateReceiptNumber`) querying up to 12 `posted` transactions lacking receipts, calculating inclusive GST, synthesizing raw binary `%PDF-1.4` bytes cleanly in memory, uploading to Supabase `receipts`, and creating `receipts` + `audit_logs` rows.

---

### 2C All 19 Specification Blueprints

- **AI Contract** ([docs/AI_INSTRUCTIONS.md](./docs/AI_INSTRUCTIONS.md)): Operating rules defining reading order and sanctioned cross-session edits (push hooks, Copilot extension, rate limiting).
- **Build Logging Protocol** ([docs/BUILD_LOGGING_PROTOCOL.md](./docs/BUILD_LOGGING_PROTOCOL.md)) and **Log Template** ([docs/templates/log_schema.md](./docs/templates/log_schema.md)): Feature log formatting rules (`build_history/`).
- **Project Overview** ([docs/project_overview.md](./docs/project_overview.md)): Product framing + enumerated **6 Governing Principles**.
- **Product Requirements** ([docs/product_requirements.md](./docs/product_requirements.md)): Functional specs **FR-1 to FR-47** and Non-Functional specs **NFR-1 to NFR-8**.
- **Business Rules** ([docs/business_rules.md](./docs/business_rules.md)): Risk weights (`2/15/30`), reminder windows (`1-6 / 7-13 / 14+`), Resend escalation vs simulated SMS/WhatsApp, VAPID push, Indian K-12 GST Notification 12/2017 & NCDRC *Aero Club* law research, Student exit rules.
- **Financial Engine Spec** ([docs/financial_engine.md](./docs/financial_engine.md)): `SELECT ... FOR UPDATE`, derived balances, **Off-By-One Anomaly Trap**, inclusive GST back-calculation.
- **Database Design** ([docs/database_design.md](./docs/database_design.md)): Logical ER schema & column specification.
- **API Specification** ([docs/api_specification.md](./docs/api_specification.md)): Server Action and Webhook contract specs.
- **Security Spec** ([docs/security.md](./docs/security.md)): Threat analysis, HMAC, RLS, AI firewall, plus honest disclosure of accepted gaps (in-memory rate limit, unencrypted client IndexedDB, email bounces).
- **System Architecture Spec** ([docs/system_architecture.md](./docs/system_architecture.md)): Stack contract, TanStack Query 5-state union (`idle -> loading -> synced | stale | conflict`), Pooler, Resend, Twilio Test OTP.
- **Design System & UI/UX Specs** ([docs/design_system.md](./docs/design_system.md) and [docs/ui_ux_specification.md](./docs/ui_ux_specification.md)): Aesthetic tokens, tabular currency numerals, solid glassmorphism fallback, and every Admin/Parent screen contract (including omitting multi-child selectors completely when a parent has only 1 child).
- **User Flows** ([docs/user_flows.md](./docs/user_flows.md)): Step-by-step **Workflows A–M** and **Cross-Workflow Dependency Table**.
- **Implementation Plan & Testing Strategy** ([docs/implementation_plan.md](./docs/implementation_plan.md) and [docs/testing_strategy.md](./docs/testing_strategy.md)): 6-session build checkpoints and verification test targets.
- **Decision Log** ([docs/decision_log.md](./docs/decision_log.md)): **Phases 1–15 ADRs** explaining *why* every architecture shift happened (Phase 11 DLT telecom blocker analysis, Phase 14 Student Directory/Reports gap closure, Phase 15 `StudentStatus` enum + Resend + 5-state UI).
- **Docs Mirror Copies** ([docs/demo_presentation_guide.md](./docs/demo_presentation_guide.md) and [docs/master_feature_inventory.md](./docs/master_feature_inventory.md)): Identical SHA256 mirror copies of the root guide & inventory docs.

---

## Part 3 Component 2 Database Engine Migrations and RLS

Before looking at tables, pause and ask like a senior DBA: **Where do 90% of amateur payment apps silently corrupt money?**

---

### 3A Beginner DBA Lesson Derived Ledger Decimal and Row Locks

#### Lesson 1 Derived Accounting Never Store Mutable Balances
Suppose Student Aarav gets billed ₹1,000 for Tuition.
- **Wrong (Mutable) Way:** Store columns `fee_assignments(total_amount, paid_amount, remaining_balance)` and run `UPDATE fee_assignments SET remaining_balance = remaining_balance - 500`. If a cheque later bounces or one reversal script skips updating the summary column, ledger totals drift permanently from cash in hand.
- **Finora's Derived Way:** `FeeAssignment` stores **ONLY** `amount` (`₹1,000`) and `dueDate`. Every movement is an append-only row in `Transaction` (flipped to `reversed` on bounce — never deleted!) or `Waiver`. Current debt is always computed from truth:
  - `amountPaid` = `SUM(Transaction.amount WHERE reconciliationStatus = 'posted')` *(excludes `cheque_pending`, `flagged`, `reversed`!)*
  - `waivedAmount` = `SUM(Waiver.amount)`
  - `remainingBalance` = `max(0, amount - amountPaid - waivedAmount)`

#### Lesson 2 Why PostgreSQL `DECIMAL(12, 2)` Instead of `FLOAT`
In binary floating-point (`FLOAT`), `0.1 + 0.2 === 0.30000000000000004`. Base-10 `DECIMAL(12, 2)` stores exact integer paise inside PostgreSQL up to ₹999.99 Crore (`9999999999.99`) with zero binary rounding drift.

#### Lesson 3 Why `SELECT ... FOR UPDATE` Stops Double-Payments
Suppose Aarav owes ₹1,000. At 10:00:00.001 AM his mother confirms ₹1,000 **UPI** while at 10:00:00.002 AM his father hands ₹1,000 **Cash** at the school desk. Without locking, both Node workers read `remaining = 1000` simultaneously and both insert ₹1,000 -> Aarav pays **₹2,000 on a ₹1,000 bill**!
With **`SELECT id, amount FROM fee_assignments WHERE id = $1 FOR UPDATE`** inside `prisma.$transaction`:
- Worker 1 locks ONLY Aarav's single `FeeAssignment` row (`fa-1`). Other students continue uninterrupted.
- Worker 2 pauses at PostgreSQL's lock queue until Worker 1 commits.
- When Worker 2 resumes, it sees Worker 1's committed `Transaction(1000)`, computes `remaining = 0`, throws an overpayment error, and rolls back cleanly!

---

### 3B Database Diagrams Step by Step Slices then Final ER Diagram

Instead of throwing 18 tables onto your screen at once, let's build the schema in **4 small slices first**, explaining each slice, and **then** look at the unified ER blueprint.

#### Step 3.1 Sub-Diagram Core School Family and Student Roster (5 Models)
```mermaid
erDiagram
    School ||--o{ User : "employs admins and provisions parents"
    School ||--o{ Student : "enrolls roster"
    User ||--o| ParentLink : "1-to-1 when role is parent"
    ParentLink ||--o{ GuardianOf : "links guardians"
    Student ||--o{ GuardianOf : "linked to family (M:N)"
```

**Diagram Explanation:**
- `School` sits at the root of multi-tenancy: both `User` and `Student` carry `schoolId` so data from School A stays separate from School B.
- When a `User` has `role = 'parent'`, they get one 1-to-1 `ParentLink` record (`userId @unique`).
- `GuardianOf` is the **Many-to-Many (M:N)** join table linking `ParentLink` and `Student`. Why use two tables instead of putting `student.parentId` directly on `Student`? Because two guardians (mother and father with separate phone logins) can share the same child, **and** one parent can manage 2–3 siblings inside one portal login!

#### Step 3.2 Sub-Diagram Billing Ledger Receipts and Adjustments (6 Models)
```mermaid
erDiagram
    FeeType ||--o{ FeeAssignment : "defines GST and amount template"
    Student ||--o{ FeeAssignment : "billed obligations"
    FeeAssignment ||--o{ Transaction : "append-only payments"
    FeeAssignment ||--o{ Waiver : "reasoned reductions"
    Transaction ||--o| Receipt : "1-to-1 immutable GST snapshot"
    Transaction ||--o{ Penalty : "cheque bounce charges"
```

**Diagram Explanation:**
- `FeeType` stores school-wide fee templates (`Tuition Fee` `exempt`, `Uniform` `taxable 18%`, `Books` `taxable 5%`).
- `FeeAssignment` assigns an obligation to a specific `Student` with a `dueDate` and `amount`, and stores **no balance column**.
- Every rupee collected appends a `Transaction` row; every fee reduction appends a `Waiver` row (with mandatory reason & `approvedById`).
- Each `Transaction` issues at most one 1-to-1 `Receipt` storing an immutable JSON snapshot of GST at the moment of payment (so future fee rate changes never alter historical receipts), and can receive `Penalty` rows if a cheque bounces.

#### Step 3.3 Sub-Diagram Compliance Alerts Offline Sync and Web Push (7 Models)
```mermaid
erDiagram
    Transaction ||--o{ AnomalyFlag : "flags mismatch or dup ref"
    Transaction ||--o| OcrStaging : "confirmedFrom stage"
    Student ||--o{ DefaulterScore : "historical risk trend"
    FeeAssignment ||--o{ ReminderLog : "queued human nudges"
    User ||--o{ AuditLog : "accountable actorId"
    User ||--o{ PushSubscription : "browser endpoints"
    School ||--o{ OfflineSyncConflict : "cross-admin visible conflicts"
```

**Diagram Explanation:**
- `AnomalyFlag` hangs off `Transaction` whenever an amount differs from expected remaining balance or shares a duplicate channel reference.
- `OcrStaging` stores Gemini-extracted slip photos with `confirmed = false`; `confirmedTransactionId` only populates after a human clerk explicitly clicks **Confirm & Post**.
- `DefaulterScore` appends timestamped snapshots (`0–100`, `low/medium/high`) per student so the Student Profile renders historical risk trends.
- `ReminderLog` tracks queued nudges (`logged -> simulated_sent | sent | failed`); `AuditLog` permanently records every money/exit/export override with verified `actorId`; `PushSubscription` stores VAPID browser keys; and `OfflineSyncConflict` elevates stale offline collisions to **school-wide admin visibility**.

#### Step 3.4 Sub-Diagram Connection Topology Pooler Keepalive vs Direct Migrations
```mermaid
flowchart LR
    APP["Next.js Server Actions (Prisma Singleton + 30s SELECT 1 keepalive)"] -->|"Transaction Pooling (6543, pgbouncer=true)"| POOL["PgBouncer Pooler"]
    CLI["Prisma CLI Migrate and apply-rls.mjs"] -->|"Direct Session Port (5432)"| PG["PostgreSQL Primary + RLS Policies"]
    POOL --> PG
    BROWSER["Parent and Admin Browser"] -->|"Realtime WebSocket (anon key + JWT)"| PG
```

**Diagram Explanation:**
- Serverless Next.js requests talk to PgBouncer on port **`6543`** (`DATABASE_URL` with `?pgbouncer=true`) so bursty app invocations reuse lightweight connections efficiently; the 30s `.unref()` keepalive timer prevents idle cold wakes without blocking CLI exits.
- Schema migrations (`prisma migrate`) and `apply-rls.mjs` require session-level advisory locks incompatible with transaction pooling, so they bypass PgBouncer directly onto port **`5432`** (`DIRECT_URL`).
- Browser clients connect directly via Supabase Realtime WebSockets using the public `anon` key + user JWT, protected directly by Postgres RLS policies.

#### Final Diagram for Component 2 Complete 18 Model Database Blueprint

```mermaid
erDiagram
    School ||--o{ User : "tenant users"
    School ||--o{ Student : "students"
    School ||--o{ FeeType : "fee catalog"
    School ||--o{ PushSubscription : "devices"
    School ||--o{ OcrStaging : "staged scans"
    School ||--o{ OfflineSyncConflict : "conflicts"
    School ||--o{ AuditLog : "audit events"

    User ||--o| ParentLink : "parent profile"
    User ||--o{ Waiver : "approves"
    User ||--o{ AnomalyFlag : "resolves"
    User ||--o{ OfflineSyncConflict : "resolves"
    User ||--o{ PushSubscription : "owns"
    User ||--o{ AuditLog : "performs"

    ParentLink ||--o{ GuardianOf : "child links"
    Student ||--o{ GuardianOf : "family links"
    Student ||--o{ FeeAssignment : "owed fees"
    Student ||--o{ Transaction : "payments"
    Student ||--o{ DefaulterScore : "risk snapshots"

    FeeType ||--o{ FeeAssignment : "instantiates"
    FeeAssignment ||--o{ Transaction : "receives"
    FeeAssignment ||--o{ Waiver : "waivers"
    FeeAssignment ||--o{ ReminderLog : "reminders"

    Transaction ||--o| Receipt : "GST receipt"
    Transaction ||--o{ Penalty : "late/bounce fee"
    Transaction ||--o{ AnomalyFlag : "discrepancies"
    Transaction ||--o| OcrStaging : "confirmedFrom"
```

**Diagram Explanation:**
- Reading top-to-bottom mirrors tenant isolation and financial ownership: **`School`** owns every entity; **`User`** acts as accountable approver/actor across overrides (`Waiver`, `AnomalyFlag`, `OfflineSyncConflict`, `AuditLog`) or connects via `ParentLink -> GuardianOf` to **`Student`**.
- Reading left-to-right shows money lifecycle: `FeeType -> FeeAssignment -> Transaction -> Receipt` with derived totals computed from `Transaction(posted)` + `Waiver` and defensive exceptions recorded in `Penalty`, `AnomalyFlag`, and `ReminderLog`.

---

### 3C Prisma Singleton Schema Migrations and Seeds

All **12 files** in `packages/db/`:

1. **DB Package Manifest** ([packages/db/package.json](./packages/db/package.json)): Exports `@smart-school/db` (`./src/index.ts` and `./client`), plus scripts `generate`, `migrate` (`prisma migrate deploy`), `migrate:dev`, `seed` (`tsx prisma/seed.ts`), and `build`.
2. **Prisma Singleton Client** ([packages/db/src/index.ts](./packages/db/src/index.ts)): Attaches `PrismaClient` onto `globalThis` (`globalForPrisma`) to avoid exhausting Postgres connection limits during Next.js hot module reloading, and fires a `SELECT 1` heartbeat every 30s (`setInterval(...).unref()`) outside unit tests.
3. **Canonical Database Schema** ([packages/db/prisma/schema.prisma](./packages/db/prisma/schema.prisma)): Defines **9 Enums** (`UserRole`, `StudentStatus`, `BalanceDisposition`, `GstTreatment`, `PaymentChannel`, `ReconciliationStatus`, `ReminderChannel`, `ReminderStatus`, `ReceiptFormat`) and all **18 Models**:
   - `School`, `User` (`@@unique([schoolId, email])` & `@@unique([schoolId, phone])`; email optional for parents), `ParentLink`, `Student` (`status: active | withdrawn | graduated | transferred`), `GuardianOf`, `FeeType`, `FeeAssignment` (zero stored paid/status columns), `Transaction`, `Receipt` (1:1 `gstDetails Json`), `Waiver`, `Penalty`, `AnomalyFlag`, `ReminderLog`, `DefaulterScore`, `AuditLog`, `PushSubscription`, `OcrStaging` (`confirmed: false` default), `OfflineSyncConflict` (`localId @unique`).
4. **All 6 Prisma Migrations (Strict Order):**
   - Migration Lock ([packages/db/prisma/migrations/migration_lock.toml](./packages/db/prisma/migrations/migration_lock.toml)): Pins `provider = "postgresql"`.
   - Init Schema ([packages/db/prisma/migrations/20260715151058_init/migration.sql](./packages/db/prisma/migrations/20260715151058_init/migration.sql)): Base tables, enums, primary/foreign keys.
   - Session 4 Extension ([packages/db/prisma/migrations/20260723135754_session4_push_ocr_reminders/migration.sql](./packages/db/prisma/migrations/20260723135754_session4_push_ocr_reminders/migration.sql)): Adds `push_subscriptions`, `ocr_staging`, and email reminder dispatch error fields.
   - DB Integrity Constraints and Indexes ([packages/db/prisma/migrations/20260726000000_constraints_and_indexes/migration.sql](./packages/db/prisma/migrations/20260726000000_constraints_and_indexes/migration.sql)): Adds SQL `CHECK (amount > 0)`, non-empty trimmed reason checks, DB-level partial unique UPI index (`WHERE channel = 'upi' AND ref_number IS NOT NULL`), and lookup composite indexes (`transactions_school_posted_idx`, `fee_assignments_school_student_idx`).
   - Initial RLS Policies ([packages/db/prisma/migrations/20260727000001_enable_rls_policies/migration.sql](./packages/db/prisma/migrations/20260727000001_enable_rls_policies/migration.sql)): Calls `ENABLE ROW LEVEL SECURITY` and installs Postgres session helper functions & initial policies.
   - RLS Role Guard Security Fix ([packages/db/prisma/migrations/20261205000001_fix_rls_role_guard/migration.sql](./packages/db/prisma/migrations/20261205000001_fix_rls_role_guard/migration.sql)): Closes a critical multi-role loophole where early RLS policies checked `school_id` without checking `u.role = 'admin'`, enforcing strict admin role checks or explicit `EXISTS (... guardian_of JOIN parent_links)` ownership.
5. **Custom RLS Runner** ([packages/db/apply-rls.mjs](./packages/db/apply-rls.mjs)): Runs RLS SQL files via `pg.Client` using a `$$`-aware dollar-quote splitter (`splitSqlStatements`) so semicolons inside PL/pgSQL function definitions do not split SQL statements early.
6. **Database Seeders** ([packages/db/prisma/seed.ts](./packages/db/prisma/seed.ts) and [packages/db/prisma/create-demo-parent.ts](./packages/db/prisma/create-demo-parent.ts)): Provision `"demo-school-id"`, `"seed-admin-01"`, system actor `"razorpay-webhook-system"`, demo parent `+919999999999` / `demo.parent@finora.test`, 5 Indian fee schemas (`18%`, `5%`, `0%`), 20 students, historical Q1 transactions, pending cheques, OCR scans, a sync conflict, and 5 audit logs.

---

## Part 4 Component 3 Authentication Authorization and Security Trade Offs

### 4A AuthN vs AuthZ Explained Simply

- **Authentication (AuthN):** Verifying identity ("Who are you?").
- **Authorization (AuthZ):** Verifying permission ("What school records or family actions may you touch?").

**Why two completely different login experiences?**
- **School Admins** work daily at desktop browsers with institutional email addresses -> **Email + Password (`bcryptjs`)**.
- **Parents** rarely check email consistently or remember complex school passwords, and India's telecom regulation (**TRAI DLT**) blocks automated bulk/OTP SMS unless a registered GST business completes paid entity verification. Meta WhatsApp Business API requires similar multi-day approval. So Finora provides **Passwordless 6-Digit Phone SMS OTP** (Twilio underneath + **Supabase Test OTP sandbox** for live demos) paired with **standing visible Email OTP fallback**, and strictly **blocks stranger signups** via `shouldCreateUser: false`.

---

### 4B Security Diagrams Step by Step Flows then Final Security Map

#### Step 4.1 Sub-Diagram Admin Email and Password Login
```mermaid
flowchart LR
    A_UI["Admin (/admin/login)"] -->|"Email + Password"| A_NA["auth.ts: admin-credentials"]
    A_NA -->|"bcryptjs check against User.passwordHash"| A_JWT["Mint HttpOnly NextAuth JWT Cookie (role='admin')"]
```

**Diagram Explanation:**
- The Admin enters institutional credentials on `/admin/login`.
- NextAuth invokes the `admin-credentials` provider in `auth.ts`, which lazily loads Prisma (`require("@smart-school/db")`) and compares passwords using `bcryptjs` against `User.passwordHash`.
- On success, NextAuth mints an encrypted `HttpOnly` JWT session cookie storing `id`, `role: "admin"`, and `schoolId`.

#### Step 4.2 Sub-Diagram Parent OTP Login (`shouldCreateUser: false`)
```mermaid
flowchart LR
    P_UI["Parent (/parent/login)"] -->|"Phone SMS or Email + shouldCreateUser: false"| SUPA["Supabase Auth OTP Verify"]
    SUPA -->|"access_token (OR demo +919999999999 / 123456)"| P_NA["auth.ts: parent-otp (supabaseAdmin.auth.getUser)"]
    P_NA -->|"Looks up pre-provisioned User + ParentLink"| P_JWT["Mint HttpOnly NextAuth JWT Cookie (role='parent')"]
```

**Diagram Explanation:**
- On `/parent/login`, the parent requests an OTP via Phone (default) or clicks *"Log in with email instead"*. Crucially, `{ shouldCreateUser: false }` prevents Supabase Auth from silently creating phantom accounts for unregistered strangers!
- After verifying the 6-digit code, the client submits the Supabase `access_token` (or the Test OTP demo credential `+919999999999` / `"123456"`) to NextAuth's `parent-otp` provider.
- The server verifies the token via `supabaseAdmin.auth.getUser`, looks up the admin-created `User` + `ParentLink`, and issues the `HttpOnly` NextAuth JWT cookie (`role: "parent"`, `parentLinkId`).

#### Step 4.3 Sub-Diagram Three Layers of Authorization Defense
```mermaid
flowchart TB
    L1["Layer 1 Edge: middleware.ts (Blocks cross-portal access: /admin vs /parent)"] --> L2["Layer 2 Server Action: require-session.ts (Verifies signed JWT + schoolId + DB GuardianOf)"]
    L2 --> L3["Layer 3 Postgres: Explicit Prisma WHERE + RLS 20261205000001"]
```

**Diagram Explanation:**
- **Layer 1 (Edge Routing):** Runs at the Edge before React renders any protected route; redirects unauthenticated visitors to login and bounces a logged-in `parent` off `/admin/*`.
- **Layer 2 (Server Action Guard):** Necessary because attackers can invoke Next.js `"use server"` `POST` endpoints directly with forged `schoolId` or `parentLinkId` payloads. `require-session.ts` strips/ignores untrusted arguments and reads verified session identities.
- **Layer 3 (Database Engine):** Combines explicit Prisma `where` filters with Postgres RLS policies (`20261205000001_fix_rls_role_guard`), protecting PostgREST/Realtime vectors directly in SQL.

#### Final Diagram for Component 3 Complete AuthN and AuthZ Architecture

```mermaid
flowchart TB
    subgraph LOGIN_PATHS["Authentication (Who You Are)"]
        AL["Admin (/admin/login)"] --> PA["auth.ts: admin-credentials (bcryptjs)"]
        PL["Parent (/parent/login)"] -->|"shouldCreateUser: false"| SUPA["Supabase Auth (SMS / Test OTP / Email)"]
        SUPA --> PP["auth.ts: parent-otp (supabaseAdmin.getUser)"]
        PA --> COOKIE["HttpOnly Signed JWT Cookie (id, role, schoolId, parentLinkId)"]
        PP --> COOKIE
    end

    subgraph AUTHZ_LAYERS["Authorization (What You May Touch)"]
        COOKIE --> MW["Layer 1: Edge middleware.ts (/api/webhooks bypassed for HMAC)"]
        MW -->|"parent on /admin"| R1["Redirect /parent/dues"]
        MW -->|"admin on /parent"| R2["Redirect /admin/dashboard"]
        MW -->|"Valid Portal Route"| SEC["Layer 2: require-session.ts + rateLimit.ts"]
        SEC -->|"Rejects spoofed client IDs"| DB["Layer 3: Prisma Scoped Filters + Postgres RLS (20261205)"]
    end
```

**Diagram Explanation:**
- **Top Half (`LOGIN_PATHS`):** Two deliberately distinct login experiences (passworded Admin desk access vs. passwordless Parent OTP) converge cleanly into **one uniform NextAuth JWT session format**.
- **Bottom Half (`AUTHZ_LAYERS`):** Notice the `/api/webhooks/razorpay` bypass in Layer 1 — Razorpay webhooks carry no user browser cookie, authenticating instead via cryptographic HMAC headers before reaching Layer 3 database writes.

---

### 4C Every Auth and Security File Explained

1. **Auth Config Engine** ([apps/web/auth.ts](./apps/web/auth.ts)): Initializes NextAuth v5 (`auth`, `handlers`, `signIn`, `signOut`) with stateless JWT sessions (`strategy: "jwt"`). Uses lazy `require("@smart-school/db")` inside `authorize()` so Edge `middleware.ts` never imports native Node Prisma drivers! Implements `admin-credentials` (`bcryptjs`) and `parent-otp` (`supabaseAdmin.auth.getUser` + Test OTP sandbox).
2. **Edge Portal Middleware** ([apps/web/middleware.ts](./apps/web/middleware.ts)): Intercepts `/admin/:path*` & `/parent/:path*`, skips `/api/webhooks/`, and blocks cross-role route access.
3. **Auth Catch-All Endpoint** (`apps/web/src/app/api/auth/[...nextauth]/route.ts`) — [open route.ts](./apps/web/src/app/api/auth/%5B...nextauth%5D/route.ts): Re-exports NextAuth `{ GET, POST }` handlers cleanly.
4. **Server Session Guards** ([apps/web/src/lib/require-session.ts](./apps/web/src/lib/require-session.ts)): Exports `AuthSessionError`, `getVerifiedSession()`, `requireAdminSession()`, `requireAdminForSchool(schoolId)`, and `requireParentSession()`. Rejects authenticated `parent` sessions on admin guards even in non-prod/tests (`securityAndBugfixes.test.ts`), and enforces server `actorId` on mutations.
5. **In-Memory Rate Limiter** ([apps/web/src/lib/rateLimit.ts](./apps/web/src/lib/rateLimit.ts)): Fixed-window `Map` counter throttling AI queries, OCR uploads, and report generation.
6. **Demo and School Helpers** ([apps/web/src/lib/demo-mode.ts](./apps/web/src/lib/demo-mode.ts) and [apps/web/src/lib/school-context.ts](./apps/web/src/lib/school-context.ts)): Centralize `isDemoMode` & `DEMO_SCHOOL_ID` (`"demo-school-id"`). *(Honest Code Nuance: Admin Server Pages currently pass `DEMO_SCHOOL_ID` down as initial props while Server Actions re-verify identity via `requireAdminForSchool`; multi-school scaling should read `session.user.schoolId` directly in SSR pages.)*
7. **Supabase SDK Clients** ([apps/web/src/lib/supabase.ts](./apps/web/src/lib/supabase.ts), [apps/web/src/lib/supabase-client.ts](./apps/web/src/lib/supabase-client.ts), and [apps/web/src/lib/supabase-admin.ts](./apps/web/src/lib/supabase-admin.ts)): Isolate browser/anon OTP & Realtime clients from the privileged server-only Service Role client (`SUPABASE_SERVICE_ROLE_KEY`).

---

### 4D Auth Alternatives Chosen Rejected and Drawbacks

| Axis | Finora Choice | Alternative A | Alternative B | Honest Drawbacks |
|---|---|---|---|---|
| **Session Store** | Stateless Encrypted JWT Cookie (`NextAuth v5`) | Opaque DB Session Table (adds SQL lookup on every page hop) | Managed Auth SaaS (Clerk/Auth0 — vendor cost & sync lag against `ParentLink`) | Cannot revoke a compromised JWT before expiry without extra DB revocation checks inside critical Server Actions. |
| **Parent OTP** | Supabase Phone SMS OTP + visible Email OTP (`shouldCreateUser: false`) | Magic-Link Email Only (parents miss desktop emails) | WhatsApp / Raw Twilio SMS Only (blocked by Meta approval & TRAI DLT corporate registration) | Relies on Test OTP sandbox for instant non-DLT demo accounts. |
| **Tenant / Family Isolation** | Edge Middleware + Server Session Guards + Explicit Prisma Filters + Postgres RLS | App-only `where` clauses (1 missed query = data leak) | Browser Direct Supabase PostgREST Only (loses Prisma `FOR UPDATE` transactional locks) | Prisma's Postgres DB role typically carries `BYPASSRLS` on Supabase, so RLS secures Supabase JS/Realtime vectors while Server Actions rely on `require-session.ts` + explicit Prisma scoping unless `SET LOCAL ROLE` is injected per transaction. |

---

## Part 5 Component 4 Deterministic Rules Engine and Core Financial Actions

This component is the **beating heart** of Finora. Six completely separate workflows — online desk cash, offline sync replay, manual cheque entry, parent UPI checkout, Razorpay webhooks, OCR slip confirmations, and bank statement matches — all route into **one single transactional funnel**: `recordPaymentInternal()`.

---

### 5A Payment Engine Diagrams Step by Step Pipeline State Machines then Final Diagram

#### Step 5.1 Sub-Diagram Idempotency Gate and Row-Level Lock
```mermaid
flowchart LR
    CALL["6 Callers (Desk, Webhook, OCR, Offline, Bank, Parent)"] --> CHK{"amount > 0?"}
    CHK -->|"No"| ERR["Throw Validation Error"]
    CHK -->|"Yes"| DUP{"Existing UPI refNumber?"}
    DUP -->|"Yes"| RET["Return existing Tx (isDuplicate=true)"]
    DUP -->|"No"| LOCK["PostgreSQL SELECT ... FOR UPDATE on FeeAssignment"]
```

**Diagram Explanation:**
- Every payment channel enters here inside `prisma.$transaction`.
- First, non-positive amounts (`<= 0`) fail immediately before touching locks.
- Next, UPI payments query `(channel = 'upi', refNumber)`: if Razorpay delivered the same webhook twice, we immediately return the existing transaction (`isDuplicate: true`) cleanly with zero duplicate ledger entry.
- Finally, PostgreSQL runs `SELECT id, amount FROM fee_assignments WHERE id = $1 FOR UPDATE`, acquiring an exclusive row-level write lock on that single student's bill so concurrent threads wait in line cleanly.

#### Step 5.2 Sub-Diagram Balance Derivation Anomaly Check and Commit
```mermaid
flowchart LR
    LOCK2["Row Locked"] --> DERIVE["Calculate preRemaining = Fee - PostedSum - WaivedSum"]
    DERIVE --> OVER{"received > preRemaining?"}
    OVER -->|"Yes"| ROLLBACK["Throw Error and Rollback (Escalates to Sync Conflict if Offline)"]
    OVER -->|"No"| ANOM["Run detectAnomaly & detectDuplicateRef BEFORE Insert"]
    ANOM --> WRITE["Insert Transaction + AnomalyFlag? + Recompute DefaulterScore to COMMIT"]
```

**Diagram Explanation:**
- Inside the locked window, the server calculates `preRemaining` by summing committed `posted` transactions and `Waiver` rows against `FeeAssignment.amount`.
- If incoming cash exceeds `preRemaining`, PostgreSQL aborts and rolls back atomically (offline sync callers catch this error to open an `OfflineSyncConflict` row).
- Crucially, `detectAnomaly` and `detectDuplicateRef` run **before** inserting the new `Transaction` row so `expectedAmount` captures `preRemaining` accurately (**preventing the Off-By-One Anomaly Trap**!).
- Then `Transaction`, optional `AnomalyFlag`, and recomputed `DefaulterScore` commit together atomically, releasing the row lock.

#### Step 5.3 Sub-Diagram Safe Post-Commit Side Effects
```mermaid
flowchart LR
    COM["Postgres Transaction Committed"] --> PUSH["Best-Effort VAPID Push (notifySchoolAdmins & notifyParentOfPayment)"]
    COM --> AI_ASYNC["Optional Non-Blocking Gemini Narration (narrateAnomaly)"]
```

**Diagram Explanation:**
- Once Postgres commits, money is safely on the ledger forever.
- Only **after** commit do best-effort Web Push alerts and asynchronous Gemini anomaly narrations run (`NFR-2` non-blocking isolation). A Google Gemini outage or expired browser push subscription can never revert committed fee money!

#### Step 5.4 Sub-Diagram Persisted Transaction State Machine
```mermaid
stateDiagram-v2
    direction LR
    [*] --> cheque_pending : channel is cheque
    [*] --> posted : channel is cash or upi or bank_transfer
    cheque_pending --> posted : markChequeCleared
    cheque_pending --> reversed : markChequeBounced with Reason and Score Recompute
    posted --> reversed : reverseTransaction with Reason and Score Recompute
    posted --> flagged : Discrepancy review
    flagged --> posted : resolveAnomaly accepted
    flagged --> reversed : resolveAnomaly reversed
```

**Diagram Explanation:**
- Physical cheques **always** start in `cheque_pending` (never counted in "Collected Today" totals!) until cleared via `markChequeCleared`, transitioning to `posted`.
- Cash, UPI, and bank transfers start immediately as `posted`.
- Neither bounces nor reversals ever delete a `Transaction` row — they transition state cleanly to `reversed`, log a human reason into `AuditLog`, and immediately recalculate `DefaulterScore` so the student's due balance re-opens!

#### Step 5.5 Sub-Diagram Derived Fee Assignment Status Machine (Zero DB Status Column)
```mermaid
stateDiagram-v2
    direction LR
    [*] --> unpaid : paid is 0 and not past dueDate
    unpaid --> partial : partial payment or waiver posted
    partial --> paid : remainingBalance is 0
    unpaid --> paid : full payment or full write_off waiver
    unpaid --> overdue : past dueDate with remainingBalance above 0
    partial --> overdue : past dueDate with remainingBalance above 0
    paid --> partial : cheque bounced or reversed before dueDate
    paid --> overdue : cheque bounced or reversed after dueDate
```

**Diagram Explanation:**
- Unlike `Transaction.reconciliationStatus`, `FeeAssignment` stores **no** status column in SQL — `@smart-school/rules` (`derivePaymentStatus()`) computes these states dynamically on every read!
- Notice the reverse arrows on the bottom: if a cheque that temporarily cleared or settled an invoice later bounces (`reversed`), the derived status automatically snaps back to `partial` or `overdue` without needing fragile multi-table cleanup scripts!

#### Final Diagram for Component 4 Complete Unified Payment Pipeline

```mermaid
flowchart TB
    IN["6 Entry Paths: recordPayment / Webhook / confirmOcrEntry / syncOffline / confirmBankMatch / UPI"] --> PRE["Validate amount > 0 & required refs"]
    PRE --> TX["Inside prisma.$transaction"]
    TX --> IDEMP{"UPI (channel, refNumber) already exists?"}
    IDEMP -->|"Yes"| DUP_RET["Return existing Transaction (isDuplicate = true)"]
    IDEMP -->|"No"| FOR_UPD["SQL Row Lock: SELECT id, amount FROM fee_assignments WHERE id = $1 FOR UPDATE"]
    FOR_UPD --> SUM_BAL["Derive preRemaining = FeeAmount - PostedSum - WaivedSum"]
    SUM_BAL --> GUARD_OP{"receivedAmount > preRemaining?"}
    GUARD_OP -->|"Yes"| ABORT["Rollback Tx (creates OfflineSyncConflict if synced offline)"]
    GUARD_OP -->|"No"| CHAN["Initial Status: cheque is cheque_pending, others posted"]
    CHAN --> PURE["Run @smart-school/rules: detectAnomaly(preRemaining) + detectDuplicateRef()"]
    PURE --> INS_TX["Insert Transaction + optional AnomalyFlag + recomputeStudentRiskInTx()"]
    INS_TX --> DONE["PostgreSQL COMMIT (Lock Released)"]
    DONE --> ASYNC["Non-Blocking Post-Commit: notifySchoolAdmins + notifyParentOfPayment + AI Narration"]
```

**Diagram Explanation:**
- **Single Funnel Architecture:** Regardless of whether cash enters via desk UI, cheque arrives via OCR staging, NEFT arrives via Bank Statement import, or UPI arrives from Razorpay webhook, 100% of money writes obey the exact same validation, lock, anomaly, risk recompute, and audit pipeline inside `recordPaymentInternal`.
- Notice the strict boundary at **`PostgreSQL COMMIT`**: synchronous ACID consistency stays inside `$transaction`, while external network side effects (`VAPID Push`, `Gemini AI`) stay cleanly outside!

---

### 5B Pure Rules Package Formulas and Off By One Trap

All **8 runtime files** inside `packages/rules/` (zero external network or DB dependencies!):

1. **Package Manifest and Barrel** ([packages/rules/package.json](./packages/rules/package.json) and [packages/rules/src/index.ts](./packages/rules/src/index.ts)): Exports `@smart-school/rules` pure modules cleanly.
2. **Central Risk Config** ([packages/rules/src/config.ts](./packages/rules/src/config.ts)): Holds `RISK_CONFIG` constants (`WEIGHT_DAYS_OVERDUE = 2`, `WEIGHT_BROKEN_PROMISES = 15`, `WEIGHT_REMAINING_RATIO = 30`, `THRESHOLD_HIGH = 60`, `THRESHOLD_MEDIUM = 30`, `DUPLICATE_REF_WINDOW_MS = 5 * 60 * 1000`, `CHEQUE_AGING_DAYS = 5`) and `scoreToRiskLevel(score)`.
3. **Derived Fee Computations** ([packages/rules/src/feeComputation.ts](./packages/rules/src/feeComputation.ts)): Exports `calculateAmountPaid` (strictly `reconciliationStatus === "posted"`), `calculateWaivedAmount`, `calculateRemainingBalance`, and `derivePaymentStatus`.
4. **Anomaly Precision Detector** ([packages/rules/src/anomaly.ts](./packages/rules/src/anomaly.ts)): Exports `round2(n)` and `detectAnomaly({ expectedRemaining, receivedAmount })`. Flagging against `preRemaining` prevents the **Off-By-One Anomaly Trap** (e.g., if ₹500 was paid previously on a ₹1,000 fee, paying the exact remaining ₹500 produces zero false mismatch!).
5. **Channel Reference Duplicate Check** ([packages/rules/src/duplicateRef.ts](./packages/rules/src/duplicateRef.ts)): `detectDuplicateRef` catches duplicate `(channel, refNumber)` pairs (even when prior cheque rows are `reversed`) while ignoring null/empty refs and cross-channel collisions.
6. **Three-Factor Defaulter Risk Scorer** ([packages/rules/src/defaulterScore.ts](./packages/rules/src/defaulterScore.ts)): Computes `min(40, days*2) + min(30, broken*15) + round((remaining / fee) * 30)` capped at `100` (`computeDefaulterScore`), rewarding partial payers proportionally alongside plain-English `computedReason`.
7. **Reminder Escalation Tiers** ([packages/rules/src/reminderTrigger.ts](./packages/rules/src/reminderTrigger.ts)): Maps `1–6d` -> Tier `1`, `7–13d` -> Tier `2`, `14+d` -> Tier `3` (`evaluateReminderTrigger`), normalizing legacy day-format records (`7` -> `2`, `14` -> `3`) safely.

---

### 5C Core Financial Server Actions Ledger Fees Offline Students Parents

- **Ledger Action Engine** ([apps/web/src/app/actions/ledger.ts](./apps/web/src/app/actions/ledger.ts), `1,181` lines):
  - `recomputeStudentRiskInTx`: Aggregator running inside active DB transactions whenever payments, waivers, or cheque bounces alter balances.
  - `recordPaymentInternal` & `recordPayment`: Validates admin auth, acquires `FOR UPDATE` locks, handles UPI idempotency, inserts transactions & anomaly flags, updates risk score, commits, and fires post-commit push hooks.
  - `applyWaiver` & `applyPenalty`: Require non-empty human `reason` & verified `approverId`, block over-waiving past remaining balance, log to `AuditLog`, and update `DefaulterScore`.
  - `markChequeBounced`, `markChequeCleared`, `reverseTransaction`: Guard valid initial statuses, demand non-whitespace bounce/reversal reasons, keep transactions immutable (`reversed`), log `AuditLog`, and recalculate risk immediately.
  - `resolveAnomaly`, `getLedgerSnapshot` (pushes `startDate`/`endDate` into SQL `groupBy` aggregates and SQL `SUM`, falls back to demo snapshot only on pooler/connection drop), `getPendingCheques`, `getAnomalies`, `getAnomaliesAction`, `getTransactionsForStudent`, `getOpenFeeAssignments`.
- **Fee Schema and Assignment Actions** ([apps/web/src/app/actions/fees.ts](./apps/web/src/app/actions/fees.ts)): Exports `createFeeType`, `updateFeeSchema` (non-retroactive on historical receipts), `deactivateFeeType` (soft delete preserving historical rows), `getFeeTypes`, `assignFee` (single student or class-wide bulk), `getFeeAssignmentsForStudent`, `getClasses`.
- **Offline Sync and Conflict Engine** ([apps/web/src/app/actions/offlineSync.ts](./apps/web/src/app/actions/offlineSync.ts)): Exports `syncOfflinePayment` (checks admin auth & `localId` idempotency, rejects UPI, replays via `recordPayment`, escalates overpayment collisions into school-wide `OfflineSyncConflict` + push alert), `reportSyncConflict`, `resolveSyncConflict` (mandatory reason + `AuditLog`), `getSyncConflicts`, `getAllSyncConflicts`.
- **Student Directory and Exit Lifecycle Actions** ([apps/web/src/app/actions/students.ts](./apps/web/src/app/actions/students.ts)): Exports `createStudent`, `bulkImportStudents` (per-row error isolation + idempotent skip on existing `admissionNumber`), `updateStudent`, `updateStudentStatus` (records server `sessionAdminId` in `AuditLog`, enforces explicit `write_off` vs `carry_forward` when leaving with unpaid debt, removes non-`active` students from active risk & reminder pools cleanly), `getStudentProfile` (school-isolated 360 history), `getStudents`.
- **Parent Provisioning and Portal Actions** ([apps/web/src/app/actions/parents.ts](./apps/web/src/app/actions/parents.ts)): Exports `createParentAccount` (E.164 check, `>= 1` student, `"ALREADY_REGISTERED"` collision message, atomic `User + ParentLink + GuardianOf`), Admin-only `addStudentToParent` & `removeStudentFromParent`, `getParentsWithLinks`, session-locked `getParentLinkId`, `getParentSchoolId`, `getMyChildrenDues`, `payDueViaUpi` (`GuardianOf` ownership check + Razorpay checkout), `getMyPaymentHistory`, and `generate80CTaxCertificateAction` (`₹1,50,000` Section 80C tuition limit).

---

## Part 6 Components 5 and 6 Razorpay Webhooks GST Receipts Reminders Tally and Push

---

### 6A Component 5 Razorpay Step by Step Diagrams then Final Payment Diagram

#### Step 6.1 Sub-Diagram Parent Checkout to Razorpay Order Creation
```mermaid
flowchart LR
    PAR["Parent Browser (/parent/pay)"] -->|"feeAssignmentId, amount"| GUARD["payDueViaUpi: Check GuardianOf + Balance"]
    GUARD -->|"amount * 100 paise + notes metadata"| RZP["Razorpay Orders API (Basic Auth or Sandbox)"]
    RZP -->|"Returns orderId"| PAR
```

**Diagram Explanation:**
- The parent submits a rupee amount (full or partial balance) from `/parent/pay`.
- `payDueViaUpi` (`parents.ts`) resolves the verified parent identity from `requireParentSession()`, checks in Postgres that the fee belongs to one of their linked children (`GuardianOf`), and ensures `0 < amount <= remainingBalance`.
- The backend converts rupees to integer paise (`Math.round(amount * 100)`), attaches `{ fee_assignment_id, student_id }` inside Razorpay order `notes` (so webhooks later know which student bill to settle!), and returns the Razorpay checkout / sandbox order payload to the parent's browser.

#### Step 6.2 Sub-Diagram Webhook Signature Check and Recovery Fallback
```mermaid
flowchart LR
    HOOK["Razorpay POST /api/webhooks/razorpay"] --> RAW["Read RAW req.text() (never req.json())"]
    RAW --> HMAC{"timingSafeEqual HMAC-SHA256 valid?"}
    HMAC -->|"No"| REJ["HTTP 400 Invalid Signature"]
    HMAC -->|"Yes"| LED["recordPaymentInternal(channel='upi', ref=paymentId) returns HTTP 200"]
    MISSED["Admin Missed-Webhook Rescue"] -->|"reconcileMissedUpiPayment(ref)"| GET_RZP["GET /v1/payments/{id}"] --> LED
```

**Diagram Explanation:**
- Because the webhook URL sits publicly on the internet without any browser cookie, `/api/webhooks/razorpay` MUST verify authenticity cryptographically. It reads the **raw byte string** via `await req.text()` (never parsing & re-serializing JSON first!), hashes it with `RAZORPAY_WEBHOOK_SECRET`, and compares against `x-razorpay-signature` using **`crypto.timingSafeEqual`** (stopping timing side-channel attacks).
- If a webhook fails signature verification -> instant HTTP `400` rejection. If valid -> calls `recordPaymentInternal` and returns HTTP `200` (even on duplicate webhook retries) to stop Razorpay retry loops.
- If a network glitch drops Razorpay's webhook completely, an admin clicks **Recover Missed UPI** (`reconcileMissedUpiPayment`), which fetches official payment details straight from `GET /v1/payments/{id}` rather than trusting clerk-typed rupee amounts, then feeds the exact same ledger pipeline!

#### Final Diagram for Component 5 Complete Razorpay Flow and Recovery

```mermaid
sequenceDiagram
    actor Parent as "Parent Browser"
    participant Action as "payDueViaUpi (parents.ts)"
    participant SDK as "razorpay.ts (packages/payments)"
    participant RZP as "Razorpay Gateway API"
    participant Route as "/api/webhooks/razorpay/route.ts"
    participant Engine as "recordPaymentInternal (ledger.ts)"

    Parent->>Action: Submit amount <= remainingBalance
    Action->>Action: Verify GuardianOf link in PostgreSQL
    Action->>SDK: initiateUpiSandboxPayment(paise, notes)
    SDK->>RZP: POST /v1/orders
    RZP-->>Parent: Checkout UI / QR Intent
    Parent->>RZP: Authorizes UPI transfer
    RZP->>Route: HTTP POST + x-razorpay-signature
    Route->>SDK: verifyRazorpayWebhookSignature(await req.text(), sig)
    alt Bad Signature
        Route-->>RZP: 400 Invalid Signature
    else Verified payment.captured / order.paid / qr_code.credited
        Route->>Engine: Atomic Row-Locked Post (or idempotent skip)
        Engine-->>Route: Committed Transaction + Push hooks
        Route-->>RZP: 200 OK
    end
```

**Diagram Explanation:**
- Follow the timeline top-to-bottom: even if the **Parent Browser** closes Chrome or loses 4G signal immediately after step `Authorizes UPI transfer`, Razorpay's server-to-server webhook (`POST /api/webhooks/razorpay`) still delivers cryptographic settlement proof to Finora's backend and commits the receipt reliably!
- Notice the **alt/else branch**: cryptographic validation happens *before* Postgres row locking, guaranteeing unauthenticated attackers cannot trigger database locks or write fake UPI payments.

---

### 6B Razorpay Package Payment Actions and Raw Webhook Route

- **Payments Package Manifest and Barrel** ([packages/payments/package.json](./packages/payments/package.json) and [packages/payments/src/index.ts](./packages/payments/src/index.ts)): Re-exports the Razorpay integration facade cleanly.
- **Razorpay SDK Integration** ([packages/payments/src/razorpay.ts](./packages/payments/src/razorpay.ts)): Private helpers `getCredentials()`, `basicAuth()`, and `razorpayFetch()` encode HTTP Basic Auth headers against `api.razorpay.com/v1`. Exports `initiateUpiSandboxPayment` (paise conversion, notes attachment, and safe `"SANDBOX"` fallback when gateway keys are absent in local dev), `verifyRazorpayWebhookSignature` (raw-body HMAC-SHA256 verified with `crypto.timingSafeEqual`), and `getMissedUpiPaymentData` (fetches authoritative gateway amount from Razorpay API).
- **Payment Actions** ([apps/web/src/app/actions/payments.ts](./apps/web/src/app/actions/payments.ts)): Exports Admin-only `initiateUpiPayment(feeAssignmentId, amount)` and `reconcileMissedUpiPayment(adminId, schoolId, refNumber, feeAssignmentId)`.
- **Public Webhook Endpoint** ([apps/web/src/app/api/webhooks/razorpay/route.ts](./apps/web/src/app/api/webhooks/razorpay/route.ts)): Reads `await req.text()`, validates HMAC header, processes `payment.captured` / `order.paid` / `qr_code.credited` events into `recordPaymentInternal` using system actor `"razorpay-webhook-system"` (or school admin fallback), triggers best-effort Web Push alerts *after* commit, and returns HTTP `200` idempotently.

---

### 6C Component 6 Operations Step by Step Diagrams then Final Operations Diagram

#### Step 6.3 Sub-Diagram GST Back-Calculation and 3-Phase Non-Locking Receipts
```mermaid
flowchart LR
    PH1["Phase 1: Fast DB Read (Transaction + FeeType GST)"] --> CALC["gst = round2(total * rate / (100 + rate)), base = total - gst"]
    CALC --> PH2["Phase 2 (ZERO DB LOCK): @react-pdf/renderer upload to 'receipts'"]
    PH2 --> PH3["Phase 3: Fast DB Write inserts Receipt (immutable gstDetails Json)"]
```

**Diagram Explanation:**
- **Phase 1 (Fast DB Read):** Fetches `Transaction`, `Student`, and `FeeType` GST settings, then immediately closes the database read without holding any row lock.
- **Inclusive Math Check:** Computes `gst = total * rate / (100 + rate)` per Indian Legal Metrology consumer law (so an 18% GST ₹118 uniform splits cleanly into `₹100` base + `₹18` GST).
- **Phase 2 (Zero DB Connections Held):** Renders A4 or 80mm thermal PDF bytes via `@react-pdf/renderer` and uploads the file over HTTPS into Supabase Storage bucket `"receipts"`. Keeping slow PDF/HTTP work outside Postgres transactions stops PgBouncer connection starvation!
- **Phase 3 (Fast DB Write):** Writes the immutable `Receipt` row freezing `gstAmount` and `gstDetails` JSON forever so future GST rate updates never alter old receipts.

#### Step 6.4 Sub-Diagram Active Defaulters and Channel-Split Reminders
```mermaid
flowchart TB
    DEF["Active Students Only (status = 'active') run evaluateReminderTrigger (Tier 1/2/3)"] --> DRAFT["Gemini draftReminderText writes ReminderLog(status = 'logged')"]
    DRAFT -->|"Admin Clicks Mark Sent"| SPLIT{"Channel Check"}
    SPLIT -->|"whatsapp or sms"| SIM["status = 'simulated_sent' (Zero API Calls)"]
    SPLIT -->|"email (null address)"| NOEM["status = 'failed', error = 'no email on file'"]
    SPLIT -->|"email (valid address)"| RES["Non-Blocking Resend Email sets 'sent' or 'failed'"]
```

**Diagram Explanation:**
- First filter: exited students (`withdrawn`, `graduated`, `transferred`) are strictly ignored (`status = 'active'`). Remaining unpaid overdue fees are sorted into escalation Tiers (`1–6d` -> `1`, `7–13d` -> `2`, `14+d` -> `3`), and Gemini drafts copy into `ReminderLog(status = 'logged')` — never auto-sent!
- When an admin clicks **Mark Sent**, `markReminderSent` splits strictly by channel: `whatsapp`/`sms` stay offline (`simulated_sent`, zero paid messaging API calls); `email` with no email address surfaces a clear `"no email on file"` state (triggering an Add Email deep-link rather than a broken retry); valid `email` dispatches asynchronously via Resend SDK!

#### Step 6.5 Sub-Diagram Safe Exports CSV / Tally XML and Auto-Pruning Push
```mermaid
flowchart LR
    REP["generateReconciliationReport & exportTallyXmlReport"] -->|"csvCell() + escapeXml() on getLedgerSnapshot"| STORE["Upload 'reports' Bucket + Write AuditLog"]
    PUSH["sendPushNotification (VAPID ECDSA)"] -->|"404 or 410 Gone"| PRUNE["Auto-Delete Expired PushSubscription Row"]
```

**Diagram Explanation:**
- Left branch: Reports query `getLedgerSnapshot` (guaranteeing export figures equal live Dashboard numbers!) and sanitize outputs (`csvCell()` prefixes Excel formula characters like `=`, `+`, `-`, `@`; `escapeXml()` escapes `<>&"'` in Tally vouchers) before uploading to Supabase `"reports"` and logging to `AuditLog`.
- Right branch: VAPID Push signs payloads with `web-push` keys and catches HTTP `404` / `410 Gone` responses (user uninstalled PWA or revoked browser permissions), automatically deleting expired `PushSubscription` rows instead of wasting cycles retrying dead endpoints forever.

#### Final Diagram for Component 6 Receipts Reminders Reports and Push

```mermaid
flowchart TB
    COMMIT["Posted Transaction or Overdue Fee"] --> RECEIPT["receipts.ts: 3-Phase Inclusive GST PDF to Storage 'receipts' + Receipt Row"]
    COMMIT --> DEFAULTER["defaulters.ts: Active Students Only compute DefaulterScore and Tiers"]
    DEFAULTER --> QUEUE["ReminderLog (status='logged', live isStale check)"]
    QUEUE -->|"Human Admin Click: markReminderSent"| DISPATCH["WhatsApp/SMS = simulated_sent, Email = Resend OR 'no email on file'"]
    COMMIT -. "Post-Commit Fire-and-Forget" .-> VAPID["push.ts: Admin Operational Alert + Parent Confirmation (Prunes 404/410)"]
    LEDGER_SNAP["getLedgerSnapshot (Single Source of Truth)"] --> REPORTS["reports.ts: csvCell CSV / ReconciliationReportPdf / escapeXml Tally XML + AuditLog"]
```

**Diagram Explanation:**
- Everything downstream of committed transactions fans out cleanly without creating race conditions:
  - **GST Receipts (`receipts.ts`)** lock nothing during PDF uploads.
  - **Defaulters & Reminders (`defaulters.ts` / `reminders.ts`)** filter exited kids out immediately, check `isStale` live before admin clicks Mark Sent, and isolate Resend email from simulated SMS/WhatsApp.
  - **Push (`push.ts`)** fires post-commit best-effort notifications and self-cleans revoked browser subscriptions.
  - **Reports (`reports.ts`)** reuse `getLedgerSnapshot` so accountants, Excel CSVs, PDFs, and Tally Prime XML always reconcile identically and record `AuditLog` entries.

---

### 6D Receipts Defaulters Reminders Reports and Web Push Actions

- **Receipts and Section 80C Engine** ([apps/web/src/app/actions/receipts.ts](./apps/web/src/app/actions/receipts.ts)): Exports `getFiscalYearLabel`, `generateReceipt` (inclusive GST math, A4 vs 80mm thermal PDF, 3-phase lock-free Supabase `"receipts"` upload, immutable `gstDetails` JSON), `getReceipts`, `getReceiptUrl`, `getReceiptsForParent`, and `generate80CTaxCertificateAction` (`GuardianOf` ownership check, filters `posted` tuition in Apr–Mar, caps at `₹1,50,000`).
- **Defaulter Tracking and Reminder Queuing** ([apps/web/src/app/actions/defaulters.ts](./apps/web/src/app/actions/defaulters.ts)): Exports `recomputeAllDefaulterScores`, `getDefaulters` (`status: "active"` filter + risk sorting + deterministic `computedReason`), `runDailyReminderJob`, `queueRemindersForStudent` (handles legacy tier `7`), and `getRecentDefaulterActivity`.
- **Reminders Queue and Resend Email** ([apps/web/src/app/actions/reminders.ts](./apps/web/src/app/actions/reminders.ts)): Exports `getRemindersQueue` (attaches dynamic `isStale` flag when due clears after drafting) and `markReminderSent` (strictly separates `whatsapp`/`sms` `simulated_sent` from Resend real email dispatch and `"no email on file"` missing-data status).
- **Reports PDF CSV and Tally XML** ([apps/web/src/app/actions/reports.ts](./apps/web/src/app/actions/reports.ts)): Exports `generateReconciliationReport` (CSV/PDF sharing `getLedgerSnapshot` figures, protected by `csvCell()`, audited via `AuditLog("report_exported")`) and `exportTallyXmlReport` (generates `<ENVELOPE>` XML Receipt Vouchers escaped via `escapeXml()`, audited via `AuditLog("tally_xml_exported")`).
- **VAPID Web Push Actions** ([apps/web/src/app/actions/push.ts](./apps/web/src/app/actions/push.ts)): Exports `savePushSubscription`, `deletePushSubscription`, `sendPushNotification` (prunes HTTP `404`/`410`, swallows errors silently), `notifySchoolAdmins`, and `notifyParentOfPayment`.

---

## Part 7 Components 7 8 and 9 AI Bank Match Nextjs UI PWA Offline and Tests

---

### 7A Component 7 AI and Bank Match Step by Step Diagrams then Final AI Diagram

Why does Finora let Gemini talk to admins and parents **without** worrying about Gemini leaking another school's records or waiving fees? Because **three independent small guardrails** block it before AI can ever cause harm.

#### Step 7.1 Sub-Diagram AI Copilot Read-Only Whitelist Firewall
```mermaid
flowchart LR
    REQ["Copilot Question (Admin or Parent)"] --> AUTH_PRE["copilotQueryAction: Pre-Fetch Scoped toolContext via require-session"]
    AUTH_PRE --> GEM["Gemini Function-Calling Loop"]
    GEM --> WL{"Tool in ADMIN or PARENT WHITELIST?"}
    WL -->|"Write / Excluded Tool"| DENY["Blocked! Suggest UI Deep Link Instead"]
    WL -->|"Allowed Read Tool"| READ["Reads ONLY Scoped toolContext"]
```

**Diagram Explanation:**
- First, `copilotQueryAction` derives role, `schoolId`, and `parentLinkId` exclusively from `require-session.ts` + DB lookups — **before** Gemini even runs! So School B's ledger or unlinked families never even enter LLM context memory.
- Next, Gemini runs a tool-calling loop constrained to `resolveToolCall()`, which checks every tool invocation against hardcoded read-only allowlists (`ADMIN_COPILOT_WHITELIST` / `PARENT_COPILOT_WHITELIST`).
- Any write action (`recordPayment`, `applyWaiver`, `markChequeBounced`) is permanently banned from both lists; Copilot responds instead with a helpful navigation deep link (`detectSuggestion()`).

#### Step 7.2 Sub-Diagram Two-Stage Human Confirmed OCR Pipeline
```mermaid
flowchart LR
    SCAN["Cheque / Slip Photo"] --> LIMIT["rateLimit + Gemini Vision (5s img / 8s AI timeout)"]
    LIMIT -->|"Outage / Timeout"| NULL_RES["Return null fields + confidence='low'"]
    LIMIT -->|"Parsed JSON"| STAGE["Insert OcrStaging(confirmed = false) - ZERO Rupees Posted"]
    STAGE -->|"Admin Checks & Clicks Confirm"| POST["confirmOcrEntryAction calls recordPaymentInternal() & marks confirmed = true"]
```

**Diagram Explanation:**
- Admins can snap messy cheque or deposit-slip photos cleanly without risking hallucinated money.
- `processOcrUpload` applies strict network timeouts (`5s` image download, `8s` Gemini REST call); if anything fails, it degrades to `{ amount: null, refNumber: null, confidence: "low" }` (**never inventing placeholder amounts like ₹1,500!**).
- Extracted values are saved ONLY into `OcrStaging(confirmed = false)`. Only after a human clerk reviews/edits the values and clicks **Confirm & Post** does `confirmOcrEntryAction` enter `recordPaymentInternal()` and flip `confirmed = true`.

#### Step 7.3 Sub-Diagram Two-Phase Bank Statement Reconciliation
```mermaid
flowchart LR
    CSV["Raw Bank Statement Lines"] --> PARSE["parseBankStatementText()"]
    PARSE --> PH1["Phase 1 Deterministic Rules: Exact UTR/Assignment ID or Name + Remaining Match"]
    PH1 -->|"Matched 100%"| AUTO["autoMatched Bucket (1-Click Confirm)"]
    PH1 -->|"Messy Remainder"| PH2["Phase 2 Gemini Semantic Match"]
    PH2 --> BUCKETS["ambiguousReview OR unlinkedSuspense"]
```

**Diagram Explanation:**
- Bulk NEFT/IMPS credits arrive as ugly CSV lines (`2026-07-25,NEFT-ICICI-Rahul Sharma VIII-A Fee,UTR90218491,5000.00`).
- `parseBankStatementText` turns raw lines into clean credit entries.
- **Phase 1 (Zero AI):** Deterministically matches exact UTR/assignment IDs or exact `studentName` + exact `remainingBalance` (`"100% Rule Match"` -> `autoMatched`).
- **Phase 2 (AI Fallback):** Sends only the noisy leftover lines (parent nicknames, abbreviations) + open assignments to Gemini, sorting them into `ambiguousReview` (human verifies!) or `unlinkedSuspense`. Zero credits post automatically without human confirmation!

#### Final Diagram for Component 7 Complete AI and Bank Reconciliation Architecture

```mermaid
flowchart TB
    subgraph COP["AI Copilot Firewall (copilotQuery.ts & ai.ts)"]
        USR["CopilotWidget / /parent/copilot"] --> SCOPE["requireAdminForSchool OR requireParentSession + DB ParentLink"]
        SCOPE --> CTX["Pre-Scoped toolContext (Zero School B / Unlinked Children)"]
        CTX --> LOOP["Gemini Tool Loop guarded by *_COPILOT_WHITELIST"]
        LOOP -->|"Deep Links Only"| USR
    end

    subgraph OCR["2-Stage OCR Gate (processOcrUpload.ts & ai.ts)"]
        UP["Upload Receipt Image checks rateLimit"] --> GEM_V["Gemini Vision (8s timeout, null on failure)"]
        GEM_V --> DB_STG["OcrStaging(confirmed = false)"]
        DB_STG -->|"Human Click Confirm"| LED_IN["recordPaymentInternal()"]
    end

    subgraph BANK["Bank Statement Matcher (reconcileBankStatement.ts & bankReconciliation.ts)"]
        RAW["Bank Statement CSV/Text"] --> P1["Phase 1 Deterministic Match (UTR / Exact Balance)"]
        P1 -->|"Remaining unmatched"| P2["Phase 2 Gemini Semantic Match"]
        P2 --> OUT["autoMatched / ambiguousReview / unlinkedSuspense via confirmBankMatch()"]
    end
```

**Diagram Explanation:**
- Look across all three subsystems (`COP`, `OCR`, `BANK`): **zero AI paths directly touch `prisma.transaction.create`!**
- **Copilot** reads a pre-scoped memory snapshot through hardcoded read-only whitelists and returns guidance + UI links.
- **OCR** requires explicit human review on `OcrStaging(confirmed = false)` before invoking `recordPaymentInternal()`.
- **Bank Reconciliation** uses deterministic rules first and requires 1-click admin approval (`confirmBankMatch`) before creating `bank_transfer` rows.

---

### 7B Every File in AI Package AI Actions and Bank Reconciliation

#### All 13 Non-Test Files in `packages/ai` (Zero Direct Prisma Dependency!)
- **AI Package Manifest and Barrel** ([packages/ai/package.json](./packages/ai/package.json) and [packages/ai/src/index.ts](./packages/ai/src/index.ts)): Workspace library importing Gemini SDK/fetch (zero Prisma imports!) and exporting all AI modules & Copilot whitelists.
- **Gemini REST Client** ([packages/ai/src/geminiClient.ts](./packages/ai/src/geminiClient.ts)): Exports `generateContent` using `process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"`, strict `AbortSignal.timeout(15_000)` guard, and clean null/fallback handling when `GEMINI_API_KEY` is absent.
- **Anomaly Narrator** ([packages/ai/src/narrateAnomaly.ts](./packages/ai/src/narrateAnomaly.ts)): Explains pre-calculated expected vs received gaps in plain English.
- **Defaulter Insight Narrator** ([packages/ai/src/narrateDefaulterInsight.ts](./packages/ai/src/narrateDefaulterInsight.ts)): Converts deterministic rule factors (`riskScore`, `daysOverdue`, `brokenPromises`, `remainingRatio`) into respectful follow-up copy.
- **Dashboard Q&A Helper** ([packages/ai/src/answerDashboardQuery.ts](./packages/ai/src/answerDashboardQuery.ts)): Answers natural-language financial summaries over pre-computed ledger totals (never writes SQL).
- **Reminder Copywriter** ([packages/ai/src/draftReminderText.ts](./packages/ai/src/draftReminderText.ts)): Crafts polite/firm/urgent copy matching `tier` (`1 | 2 | 3 | 7 | 14`), falling back cleanly to structured templates if Gemini is offline.
- **Safe Vision OCR Extractor** ([packages/ai/src/processOcrUpload.ts](./packages/ai/src/processOcrUpload.ts)): Downloads slip images (5s timeout) and invokes Gemini Vision (8s timeout), returning `{ amount: null, refNumber: null, confidence: "low" }` on any error.
- **Weekly Executive Digest** ([packages/ai/src/generateWeeklyDigest.ts](./packages/ai/src/generateWeeklyDigest.ts)): Narrates 7-day collection metrics, pending cheque aging, and risk trends.
- **Copilot Engine and Whitelists** ([packages/ai/src/copilotQuery.ts](./packages/ai/src/copilotQuery.ts)): Defines `ADMIN_COPILOT_WHITELIST` (9 read actions: `getLedgerSnapshot`, `getRemindersQueue`, `narrateAnomaly`, `narrateDefaulterInsight`, `generateWeeklyDigest`, `answerHowDoI`, `getStudentProfile`, `getDefaulters`, `getStudents`) and `PARENT_COPILOT_WHITELIST` (3 read actions: `getMyChildrenDues`, `getMyPaymentHistory`, `answerHowDoI`). *(Verified Detail: `PARENT_TOOLS` still declares `narrateAnomaly`, but `resolveToolCall()` enforces `PARENT_COPILOT_WHITELIST` so execution is blocked at runtime!)* Exports `detectSuggestion()` for read-only page deep links.
- **Grounded Documentation Search** ([packages/ai/src/answerHowDoI.ts](./packages/ai/src/answerHowDoI.ts)): Answers product & GST policy questions from curated `ADMIN_EXCERPTS` (14 topics) and `PARENT_EXCERPTS` (7 topics).
- **Indic Batch Translator** ([packages/ai/src/translateText.ts](./packages/ai/src/translateText.ts)): Supports single (`translateTextWithGemini`) and batch (`translateBatchWithGemini`) translation across 8 Indic/English locales (`LANGUAGE_NAME_MAP`).
- **Bank Statement Reconciliation Engine** ([packages/ai/src/reconcileBankStatement.ts](./packages/ai/src/reconcileBankStatement.ts)): Exports `parseBankStatementText` + 2-phase `reconcileBankStatement`.

#### Server Action Wrappers for AI and Bank Reconciliation
- **AI Action Bridge** ([apps/web/src/app/actions/ai.ts](./apps/web/src/app/actions/ai.ts), `675` lines): Enforces `require-session.ts`, `rateLimit.ts`, and persistence around `narrateAnomalyAction`, `narrateDefaulterAction`, `answerDashboardQueryAction`, `draftReminderAction`, `processOcrUploadAction` (writes `OcrStaging confirmed: false`), `confirmOcrEntryAction` (checks school + unconfirmed flag before `recordPaymentInternal`), `getOcrStagingRecords`, `generateWeeklyDigestAction`, `copilotQueryAction` (ignores client-spoofed `parentLinkId`), `translateTextAction`, `translateBatchAction`, and `reconcileBankStatementAction`.
- **Bank Statement Match Actions** ([apps/web/src/app/actions/bankReconciliation.ts](./apps/web/src/app/actions/bankReconciliation.ts)): Exports Admin-guarded `runBankReconciliation(schoolId, rawStatementText)` and `confirmBankMatch(schoolId, feeAssignmentId, amount, refNumber, date)` (posting matched lines via `recordPayment(..., channel: "bank_transfer")`).

---

### 7C Component 8 Frontend State Offline and PWA Step by Step Diagrams then Final UI Diagram

#### Step 7.4 Sub-Diagram Five-State Financial UI Union (`NFR-8`)
```mermaid
flowchart LR
    ACT["Server Action + TanStack Query"] --> DECIDE{"useDataState() Evaluator"}
    RT["Supabase Realtime CDC Channel"] -->|"Refetches on DB commit"| ACT
    DECIDE -->|"Fresh connection, 0 conflicts"| SYNCED["synced (Normal Data Render)"]
    DECIDE -->|"Offline or socket dropped"| STALE["stale (Last-Synced Warning Banner)"]
    DECIDE -->|"Queued item failed server balance"| CONF["conflict (Urgent Sync Conflict Banner)"]
```

**Diagram Explanation:**
- Financial screens never use plain `isLoading` spinners alone because a dropped Realtime WebSocket or queued offline item could look deceptively current (`synced`).
- Every financial screen queries data via TanStack Query v5 while Supabase Realtime CDC triggers instant zero-lag query invalidations on committed DB rows.
- `useDataState()` computes a strict 5-value union (`idle -> loading -> synced | stale | conflict`) that `FiveStateRenderer.tsx` turns into clear, honest banners when stale or conflicted!

#### Step 7.5 Sub-Diagram IndexedDB Offline Queue and Service Worker Caching Boundaries
```mermaid
flowchart LR
    UI_OFF["Offline Fee Desk (cash / cheque ONLY; UPI rejected)"] -->|"enqueueOfflinePayment"| IDB["IndexedDB 'finora-offline-db' (local_id UUID)"]
    IDB -->|"iOS-first Manual Sync Now"| REPLAY["syncOfflinePayment runs recordPayment()"]
    SW["public/sw.js"] -->|"Static shell & _next/static"| CACHE["Cache First"]
    SW -->|"api/* & auth routes"| NET["Network Only (Zero Stale Token Caching)"]
```

**Diagram Explanation:**
- **Left Half (Data Queue):** Offline clerks can only queue `cash` or `cheque` inside browser IndexedDB (`enqueueOfflinePayment` explicitly rejects `upi`); client-generated `local_id` UUIDs prevent double-posting during retries, and **"Sync Now"** acts as a first-class control because iOS Safari lacks reliable Background Sync.
- **Right Half (`sw.js` Boundary):** The Service Worker caches UI shell bundles (`/_next/static/`) so screens open offline, while marking `/api/*` and NextAuth endpoints strictly **Network Only** so stale balances or auth sessions never get served from cache!

#### Final Diagram for Component 8 Complete Browser PWA Audio and UI Architecture

```mermaid
flowchart TB
    subgraph SHELL["Browser & PWA Shell (layout.tsx, Providers.tsx, manifest.json, sw.js)"]
        SW_ALL["Service Worker (Static Cache + VAPID push/notificationclick + Network-Only APIs)"]
        I18N_P["I18nProvider + LanguageSwitcher (8 Languages with English Key Fallback)"]
        SOUND["soundbox.ts (TTS Payment Chimes) & playTactileSound.ts"]
    end

    subgraph DATA_FLOW["Deterministic 5-State Data & Offline Engine"]
        TQ["TanStack Query (queryClient.ts) + Supabase Realtime"]
        IDB_Q["IndexedDB Offline Queue (offlineQueue.ts: Cash/Cheque Only)"]
        STATE_U["useDataState() outputs FiveStateRenderer (idle, loading, synced, stale, conflict)"]
        TQ --> STATE_U
        IDB_Q -->|"Manual Sync / Conflict Count"| STATE_U
    end

    subgraph PORTALS["Portals & 23 Components"]
        ADM["Admin Routes (20 files): Dashboard, Ledger, Defaulters, OCR, Sync, Reminders, Reports, Students"]
        PAR["Parent Routes (9 files): Login, Cockpit, Dues, Pay, History, Copilot, Settings"]
        STATE_U --> ADM
        STATE_U --> PAR
        I18N_P --> PAR
        SOUND --> ADM
        SOUND --> PAR
    end
```

**Diagram Explanation:**
- **Top Layer (`SHELL`):** Wraps the entire app in PWA installability (`manifest.json` + `sw.js`), tactile audio feedback + retail-counter voice Soundbox announcements (`soundbox.ts`), and parent localization (`I18nProvider`).
- **Middle Layer (`DATA_FLOW`):** Merges online server fetches + Realtime live events + local IndexedDB state into the single `FiveStateRenderer` truthfulness layer (`NFR-8`).
- **Bottom Layer (`PORTALS`):** Feeds both surfaces — Admin routes stay English desktop-rich, while Parent routes consume `I18nProvider` across mobile-first screens (`MobileBottomNav`, single-child DOM clean dues view).

---

### 7D Web Configs PWA Libs Shell Pages 23 Components and 8 Languages

#### 1. Next.js Configs and Vitest Harness (`apps/web/`)
- **Web App Manifest** ([apps/web/package.json](./apps/web/package.json)): Declares `next@15.0.3`, `react@19.0.0-rc`, `next-auth@5.0.0-beta.25`, `@tanstack/react-query`, `@supabase/supabase-js`, `@react-pdf/renderer`, `lucide-react`, `recharts`, `resend`, `web-push`, `bcryptjs`, plus workspace packages `@smart-school/{db,rules,payments,ai}`.
- **Next Config** ([apps/web/next.config.mjs](./apps/web/next.config.mjs)): Sets `transpilePackages` for all 4 workspace packages and `serverExternalPackages: ["bcryptjs", "@react-pdf/renderer"]` so Node native/PDF engines aren't bundled wrongly by Webpack.
- **Next Type Declarations** ([apps/web/next-env.d.ts](./apps/web/next-env.d.ts)): Auto-generated Next.js ambient route/image types.
- **Web TypeScript Config and Cache** ([apps/web/tsconfig.json](./apps/web/tsconfig.json) and [apps/web/tsconfig.tsbuildinfo](./apps/web/tsconfig.tsbuildinfo)): Extends root strict TS config, maps `@/* -> ./src/*`, and caches incremental type builds.
- **Styling Tooling** ([apps/web/tailwind.config.ts](./apps/web/tailwind.config.ts) and [apps/web/postcss.config.mjs](./apps/web/postcss.config.mjs)): Define Finora's "Ink & Paper" semantic CSS theme tokens (`surface-1`, `surface-2`, `ink`, `money`) and PostCSS plugins.
- **Vitest Test Config** ([apps/web/vitest.config.ts](./apps/web/vitest.config.ts)): Aliases `@/auth` -> `tests/auth-mock.ts` and injects a custom `stripUseServerDirective` Vite plugin removing `"use server";` / `"use client";` so tests import Server Actions cleanly in pure Node.

#### 2. Public PWA Assets (`apps/web/public/`)
- **PWA Web Manifest** ([apps/web/public/manifest.json](./apps/web/public/manifest.json)): Installable standalone app manifest (`start_url: "/admin/dashboard"`).
- **Service Worker** ([apps/web/public/sw.js](./apps/web/public/sw.js)): Caches static shell assets (`/_next/static/`), skips `/api/` & auth paths (`network-only`), and listens for `push` and `notificationclick`.
- **App Icons** ([apps/web/public/icon-192x192.png](./apps/web/public/icon-192x192.png) and [apps/web/public/icon-512x512.png](./apps/web/public/icon-512x512.png)): 192px & 512px PNG binaries (`987 B` & `3,110 B`).

#### 3. Remaining 8 Client/Utility Modules in `apps/web/src/lib/` *(7 Auth/Security/Supabase modules covered in Section 4C)*
- **IndexedDB Queue** ([apps/web/src/lib/offlineQueue.ts](./apps/web/src/lib/offlineQueue.ts)): Browser store generating client `local_id` UUIDs and rejecting `upi` payments offline (`/UPI payments cannot be queued offline/`).
- **TanStack Query Client** ([apps/web/src/lib/queryClient.ts](./apps/web/src/lib/queryClient.ts)): Shared React Query v5 singleton configuration.
- **Five-State Hook** ([apps/web/src/lib/useDataState.ts](./apps/web/src/lib/useDataState.ts)): Computes `idle | loading | synced | stale | conflict` from query status, connectivity, and unresolved conflicts.
- **Bilingual Audio Soundbox** ([apps/web/src/lib/soundbox.ts](./apps/web/src/lib/soundbox.ts)): Plays a chime + W3C Web Speech payment confirmation voice when UPI/cheque payments post.
- **Tactile Audio Synthesizer** ([apps/web/src/lib/playTactileSound.ts](./apps/web/src/lib/playTactileSound.ts)): Synthesizes click/success/warning Web Audio tones with zero external sound files.
- **UPI Intent QR Helper** ([apps/web/src/lib/upiQr.ts](./apps/web/src/lib/upiQr.ts)): Builds client `upi://pay` intent URIs & SVG QRs *(pair with Razorpay Orders in `payments.ts` for automated webhooks rather than manual bank matching)*.
- **WhatsApp Link Helper** ([apps/web/src/lib/whatsapp.ts](./apps/web/src/lib/whatsapp.ts)): Pure `sanitizePhone`, `buildWhatsAppPaymentUrl`, and `buildSiblingBundledWhatsAppUrl` helpers launching manual `https://wa.me` tabs with zero API spend.
- **Disconnected Demo Snapshot** ([apps/web/src/lib/demo-data.ts](./apps/web/src/lib/demo-data.ts)): Read-only fallback fixture returned only if Postgres drops unreachable during demos.

#### 4. Global App Shell and Landing Showcase
- **Global Stylesheet** ([apps/web/src/globals.css](./apps/web/src/globals.css)): Semantic color variables, tabular numerals (`font-variant-numeric`), and glassmorphism fallback CSS.
- **Root Layout** ([apps/web/src/app/layout.tsx](./apps/web/src/app/layout.tsx)): Loads `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono`, registers `sw.js`, and mounts `Providers` + `I18nProvider`.
- **Context Providers** ([apps/web/src/app/Providers.tsx](./apps/web/src/app/Providers.tsx)): Wraps app tree in NextAuth `SessionProvider` & TanStack `QueryClientProvider`.
- **Landing Showcase** ([apps/web/src/app/page.tsx](./apps/web/src/app/page.tsx)): `914`-line interactive landing page (`fireConfetti`, `AmbientParticlesCanvas`, `TiltSpotlightCard`, `SoundEqualizer`, `Navbar`, `Hero`, `LiveTerminalShowcase`, `FlagshipInnovations`, `ImpactMetrics`, `TechArchitecture`, `Footer`, `HomePage`).

#### 5. Every Admin Route (`apps/web/src/app/admin/` — All 20 Files)
- **Admin Layout Shell** ([apps/web/src/app/admin/layout.tsx](./apps/web/src/app/admin/layout.tsx)): Desktop sidebar navigation, `OfflineSyncStatusBadge`, `SoundboxToggle`, `IosBanner`, and floating `CopilotWidget(role="admin")`.
- **Admin Index Redirect** ([apps/web/src/app/admin/page.tsx](./apps/web/src/app/admin/page.tsx)): Redirects `/admin` to `/admin/dashboard`.
- **Admin Login Page** ([apps/web/src/app/admin/login/page.tsx](./apps/web/src/app/admin/login/page.tsx)): Admin email/password form invoking `signIn("admin-credentials")`.
- **Dashboard Server Page** ([apps/web/src/app/admin/dashboard/page.tsx](./apps/web/src/app/admin/dashboard/page.tsx)): Pre-fetches SSR KPI snapshot & risk feed for the dashboard.
- **Dashboard Client View** ([apps/web/src/app/admin/dashboard/DashboardClient.tsx](./apps/web/src/app/admin/dashboard/DashboardClient.tsx)): Interactive dashboard bound to Supabase Realtime + `FiveStateRenderer`, `LedgerKpiHeader`, `ChannelBarChart`, and `DemoScenarioSwitcher`.
- **Master Ledger View** ([apps/web/src/app/admin/ledger/page.tsx](./apps/web/src/app/admin/ledger/page.tsx)): Multi-tab ops workspace (Transactions, Pending Cheques >5d alert, Anomalies, `BankReconciliationTab`, online/offline cash/cheque entry, inline OCR staging).
- **Transaction Actions Modal** ([apps/web/src/app/admin/ledger/TransactionActionsModal.tsx](./apps/web/src/app/admin/ledger/TransactionActionsModal.tsx)): Reason-enforced modal for Waivers, Penalties, Cheque Clearance, Cheque Bounces, and Reversals.
- **Defaulters View** ([apps/web/src/app/admin/defaulters/page.tsx](./apps/web/src/app/admin/defaulters/page.tsx)): Groups & sorts `active` defaulters by `RiskBadge`, rendering rule-computed `computedReason` even if Gemini AI fails.
- **Dedicated OCR Scanner** ([apps/web/src/app/admin/ocr/page.tsx](./apps/web/src/app/admin/ocr/page.tsx)): Two-stage cheque/slip scanner (`OcrStaging confirmed: false` -> edit -> mandatory human Confirm & Post).
- **Offline Sync & Conflict Center** ([apps/web/src/app/admin/offline-sync/page.tsx](./apps/web/src/app/admin/offline-sync/page.tsx)): Displays local device IndexedDB queue, iOS-first **Sync Now** button, and school-wide `OfflineSyncConflict` resolver.
- **Admin Parent Directory** ([apps/web/src/app/admin/parents/page.tsx](./apps/web/src/app/admin/parents/page.tsx)): Parent provisioning (`ParentOnboardingModal`) & child linking page.
- **Admin Receipts Console** ([apps/web/src/app/admin/receipts/page.tsx](./apps/web/src/app/admin/receipts/page.tsx)): A4 & 80mm thermal GST receipts archive (`PosReceiptModal`).
- **Human Reminders Queue** ([apps/web/src/app/admin/reminders/page.tsx](./apps/web/src/app/admin/reminders/page.tsx)): Editable queued messages showing live stale-due banner, `"no email on file"` + Add Email deep-link, manual Resend retry, and `wa.me` launcher.
- **Accounting Reports Exporter** ([apps/web/src/app/admin/reports/page.tsx](./apps/web/src/app/admin/reports/page.tsx)): Date-range preview matching live dashboard totals + CSV, PDF (`ReconciliationReportPdf`), and Tally XML export with audit confirmation.
- **Fee & Alert Settings** ([apps/web/src/app/admin/settings/page.tsx](./apps/web/src/app/admin/settings/page.tsx)): Fee Type GST treatment setup & Admin Web Push opt-in.
- **Student Directory** ([apps/web/src/app/admin/students/page.tsx](./apps/web/src/app/admin/students/page.tsx)): Roster table with search, Bulk CSV import, Bulk fee assignment, and Student Exit links.
- **Student Directory Modals** ([apps/web/src/app/admin/students/StudentModals.tsx](./apps/web/src/app/admin/students/StudentModals.tsx)): Create single student, partial-batch CSV upload diagnostics, fee assign, and Exit Status (`write_off` vs `carry_forward`) modals.
- **Student Profile SSR Shell** (`apps/web/src/app/admin/students/[id]/page.tsx`) — [open page.tsx](./apps/web/src/app/admin/students/%5Bid%5D/page.tsx): Server loader reading student 360 profile by ID.
- **Student Profile UI** (`apps/web/src/app/admin/students/[id]/StudentProfileClient.tsx`) — [open StudentProfileClient.tsx](./apps/web/src/app/admin/students/%5Bid%5D/StudentProfileClient.tsx): Consolidated view showing assignments, transactions, waivers/penalties, reminder logs, risk trend, guardian prompts, and Exit Status changer even for exited students.
- **Student Quick Payment Modal** (`apps/web/src/app/admin/students/[id]/RecordPaymentModal.tsx`) — [open RecordPaymentModal.tsx](./apps/web/src/app/admin/students/%5Bid%5D/RecordPaymentModal.tsx): Student-scoped cash/cheque payment entry dialog.

#### 6. Every Parent Route (`apps/web/src/app/parent/` — All 9 Files)
- **Parent Layout Shell** ([apps/web/src/app/parent/layout.tsx](./apps/web/src/app/parent/layout.tsx)): Mobile-first chrome, `MobileBottomNav`, persistent `LanguageSwitcher`, `IosBanner`, and zero admin menu leakage.
- **Parent Index Redirect** ([apps/web/src/app/parent/page.tsx](./apps/web/src/app/parent/page.tsx)): Redirects `/parent` to `/parent/dues`.
- **Parent Passwordless OTP Login** ([apps/web/src/app/parent/login/page.tsx](./apps/web/src/app/parent/login/page.tsx)): Phone SMS OTP (default) + visible Email OTP option enforcing `shouldCreateUser: false`, 60s resend timer, and Demo Test OTP path.
- **Parent Dues Home** ([apps/web/src/app/parent/dues/page.tsx](./apps/web/src/app/parent/dues/page.tsx)): Linked children dues & Section 80C tax download (**omits multi-child selector DOM element completely when only 1 child exists**!).
- **Parent Pay Checkout** ([apps/web/src/app/parent/pay/page.tsx](./apps/web/src/app/parent/pay/page.tsx)): Partial/full Razorpay UPI flow with explicit unpaid remainder warning & spoken Soundbox confirmation.
- **Parent History and Receipts** ([apps/web/src/app/parent/history/page.tsx](./apps/web/src/app/parent/history/page.tsx)): Linked family payment timeline, live GST receipt downloads (`PosReceiptModal`), and Sec 80C certificate generator.
- **Parent Copilot Tab** ([apps/web/src/app/parent/copilot/page.tsx](./apps/web/src/app/parent/copilot/page.tsx)): Multilingual assistant constrained strictly to `PARENT_COPILOT_WHITELIST` with localized prompt chips.
- **Parent Family Cockpit** ([apps/web/src/app/parent/cockpit/page.tsx](./apps/web/src/app/parent/cockpit/page.tsx)): Household multi-child dues overview & calendar schedule.
- **Parent Preferences** ([apps/web/src/app/parent/settings/page.tsx](./apps/web/src/app/parent/settings/page.tsx)): 8-language toggle, Payment Confirmation Push toggle (`PushSettingsToggle`), and linked child details.

#### 7. All 23 UI Components (`apps/web/src/components/`)
- [apps/web/src/components/BankReconciliationTab.tsx](./apps/web/src/components/BankReconciliationTab.tsx) — 3-bucket NEFT/UPI statement matcher & 1-click confirmer
- [apps/web/src/components/ChannelBarChart.tsx](./apps/web/src/components/ChannelBarChart.tsx) — Recharts channel revenue bar graph
- [apps/web/src/components/CopilotWidget.tsx](./apps/web/src/components/CopilotWidget.tsx) — Session-scoped React-state-only AI assistant drawer (`FR-33`) + navigation pills
- [apps/web/src/components/DemoScenarioSwitcher.tsx](./apps/web/src/components/DemoScenarioSwitcher.tsx) — Client preview switcher for live demo presentations
- [apps/web/src/components/FiveStateRenderer.tsx](./apps/web/src/components/FiveStateRenderer.tsx) — Enforces deterministic `idle / loading / synced / stale / conflict` visual states (`NFR-8`)
- [apps/web/src/components/GlassCard.tsx](./apps/web/src/components/GlassCard.tsx) — Glassmorphic card with solid surface fallback (`NFR-3`)
- [apps/web/src/components/I18nProvider.tsx](./apps/web/src/components/I18nProvider.tsx) — Locale context falling back cleanly to `en.json` keys when partial regional translations omit nested keys
- [apps/web/src/components/IosBanner.tsx](./apps/web/src/components/IosBanner.tsx) — Guides Safari iOS users via *"Tap Share -> Add to Home Screen"* (`FR-26`)
- [apps/web/src/components/LanguageSwitcher.tsx](./apps/web/src/components/LanguageSwitcher.tsx) — 8-language switcher scoped strictly to Parent routes
- [apps/web/src/components/LedgerKpiHeader.tsx](./apps/web/src/components/LedgerKpiHeader.tsx) — Tabular KPI bar showing Collected (`posted` only), Outstanding, Pending Cheques, Match %, and Anomalies
- [apps/web/src/components/MetricCard.tsx](./apps/web/src/components/MetricCard.tsx) — Compact KPI summary tile
- [apps/web/src/components/MobileBottomNav.tsx](./apps/web/src/components/MobileBottomNav.tsx) — Parent thumb-friendly bottom navigation tabs
- [apps/web/src/components/OfflineSyncStatusBadge.tsx](./apps/web/src/components/OfflineSyncStatusBadge.tsx) — Live connectivity + local queue count + conflict pulse badge
- [apps/web/src/components/ParentOnboardingModal.tsx](./apps/web/src/components/ParentOnboardingModal.tsx) — E.164 phone validator & multi-child linking dialog
- [apps/web/src/components/PosReceiptModal.tsx](./apps/web/src/components/PosReceiptModal.tsx) — Dual 80mm thermal POS & A4 formal GST receipt preview modal
- [apps/web/src/components/PushSettingsToggle.tsx](./apps/web/src/components/PushSettingsToggle.tsx) — Browser Push permission & VAPID subscription switch
- [apps/web/src/components/QuickActionButton.tsx](./apps/web/src/components/QuickActionButton.tsx) — Tactile shortcut button
- [apps/web/src/components/ReceiptPdf.tsx](./apps/web/src/components/ReceiptPdf.tsx) — `@react-pdf/renderer` A4 & 80mm thermal GST receipt document template
- [apps/web/src/components/ReconciliationReportPdf.tsx](./apps/web/src/components/ReconciliationReportPdf.tsx) — `@react-pdf/renderer` formal school accounting report template
- [apps/web/src/components/RiskBadge.tsx](./apps/web/src/components/RiskBadge.tsx) — Admin-only `HIGH` / `MEDIUM` / `LOW` pill
- [apps/web/src/components/SoundboxToggle.tsx](./apps/web/src/components/SoundboxToggle.tsx) — Header switch toggling spoken payment chimes
- [apps/web/src/components/StatusBadge.tsx](./apps/web/src/components/StatusBadge.tsx) — Consistent status pill shared across Admin and localized Parent views
- [apps/web/src/components/TransactionInspectorDrawer.tsx](./apps/web/src/components/TransactionInspectorDrawer.tsx) — Slide-over drawer showing GST details, UTR reference, and full chronological Audit Trail

#### 8. All 8 Localization Files (`apps/web/src/i18n/`)
- Full `9`-group English & Hindi dictionaries (`92` keys each): [apps/web/src/i18n/en.json](./apps/web/src/i18n/en.json) and [apps/web/src/i18n/hi.json](./apps/web/src/i18n/hi.json) cover `Navigation`, `Dues`, `Payment`, `History`, `Settings`, `Copilot`, `Tax`, `GST`, and `Installment`.
- Core `6`-group regional dictionaries (`46` keys each; `I18nProvider` falls back to English for `Tax`/`GST`/`Installment` labels, paired with `translateBatchAction`):
  - Bengali: [apps/web/src/i18n/bn.json](./apps/web/src/i18n/bn.json)
  - Gujarati: [apps/web/src/i18n/gu.json](./apps/web/src/i18n/gu.json)
  - Kannada: [apps/web/src/i18n/kn.json](./apps/web/src/i18n/kn.json)
  - Marathi: [apps/web/src/i18n/mr.json](./apps/web/src/i18n/mr.json)
  - Tamil: [apps/web/src/i18n/ta.json](./apps/web/src/i18n/ta.json)
  - Telugu: [apps/web/src/i18n/te.json](./apps/web/src/i18n/te.json)

---

### 7E Component 9 Complete Vitest Test Suite Breakdown

All **13 test & mock files** (`80` total unit/mocked integration assertions):

1. [packages/rules/src/__tests__/duplicateRef.test.ts](./packages/rules/src/__tests__/duplicateRef.test.ts) — `7` pure unit tests verifying same-channel reference duplication (including `reversed` cheques), cross-channel tolerance, and null/empty handling.
2. [packages/rules/src/__tests__/transactionConstraints.test.ts](./packages/rules/src/__tests__/transactionConstraints.test.ts) — `3` documented SQL constraint placeholders (`expect(true).toBe(true)`) pointing to Postgres `CHECK (amount > 0)` & `NOT NULL` DDL migrations since DB triggers execute inside live Postgres rather than mocked unit runs.
3. [packages/ai/src/__tests__/copilotAlignment.test.ts](./packages/ai/src/__tests__/copilotAlignment.test.ts) — `2` tests checking 1:1 `ADMIN_TOOLS` <-> `ADMIN_COPILOT_WHITELIST` parity and non-hallucinating `null`/`"low"` OCR outage fallback.
4. [packages/ai/src/__tests__/reconcileBankStatement.test.ts](./packages/ai/src/__tests__/reconcileBankStatement.test.ts) — `3` tests verifying bank CSV parsing, exact deterministic match, and graceful `unlinkedSuspense` handling.
5. [apps/web/tests/auth-mock.ts](./apps/web/tests/auth-mock.ts) — NextAuth stub wired by `vitest.config.ts`.
6. [apps/web/src/__tests__/reconciliation.test.ts](./apps/web/src/__tests__/reconciliation.test.ts) — `10` tests covering `cheque_pending`, Off-By-One Anomaly Trap (`expectedAmount = 500`), exact partial completion zero-flag, UPI idempotency, `markChequeBounced` audit + risk recompute, `markChequeCleared`, and blank-reason conflict rejection.
7. [apps/web/src/__tests__/studentDirectory.test.ts](./apps/web/src/__tests__/studentDirectory.test.ts) — `5` tests covering partial-batch CSV resilience, `admissionNumber` re-run idempotency, exit disposition requirement, `write_off` waiver + audit log, and smooth zero-balance exits.
8. [apps/web/src/__tests__/waiverPenaltyAudit.test.ts](./apps/web/src/__tests__/waiverPenaltyAudit.test.ts) — `5` tests verifying mandatory non-empty reason, verified approver, and `AuditLog` entries on waivers & penalties.
9. [apps/web/tests/session3.test.ts](./apps/web/tests/session3.test.ts) — `8` tests covering 3-factor partial-payment score reduction, non-blocking push resilience, offline UPI rejection, stale overpayment conflict, cross-school profile block, and `status: "active"` defaulter filter.
10. [apps/web/tests/session4.test.ts](./apps/web/tests/session4.test.ts) — `10` tests covering async `narrateAnomalyAction`, OCR `confirmed: false` staging gate, duplicate confirmation/cross-school OCR IDOR rejections, and static bans preventing write tools from entering Copilot whitelists.
11. [apps/web/tests/session5.test.ts](./apps/web/tests/session5.test.ts) — `8` tests verifying parent provisioning guards, E.164 check, duplicate `"ALREADY_REGISTERED"`, unknown-user empty dues, `payDueViaUpi` limits, and Parent Copilot ban list.
12. [apps/web/tests/session6.test.ts](./apps/web/tests/session6.test.ts) — `6` tests verifying inclusive 18% GST (`118 -> 18 tax + 100 base`), fixed-window `rateLimit`, report export audit logging, `"no email on file"` status, and WhatsApp remaining `simulated_sent`.
13. [apps/web/tests/securityAndBugfixes.test.ts](./apps/web/tests/securityAndBugfixes.test.ts) — `13` security regression tests covering parent rejection in `requireAdminForSchool`, Admin-only guardian link edits, DB `ParentLink` override on `payDueViaUpi`, IDOR & ₹0 fixes across both Sec 80C helpers, ignored client `parentLinkId` in `copilotQueryAction` & `getParentLinkId`, verified `sessionAdminId` in `updateStudentStatus`, legacy tier `7` normalization in `queueRemindersForStudent`, whitespace reversal rejection, DB date-filter pushdown in `getLedgerSnapshot`, and `escapeXml` sanitization in Tally XML.

---

## Part 8 Complete Integrated System Diagram Traces Trade Offs and Interview Grilling

Now that every single component has been explained individually with simple sub-diagrams first, **zoom all the way out**. Look at the entire Finora platform working together as one coherent machine.

---

### 8A Final Complete End to End System Architecture Diagram

```mermaid
flowchart TB
    subgraph BROWSER["1. Client Surfaces (Browser and PWA)"]
        ADM["Admin Routes (/admin/*: Dashboard, Ledger, Defaulters, OCR, Sync, Reminders, Reports, Students)"]
        PAR["Parent Routes (/parent/*: Dues, Pay, History, Copilot, Cockpit, 8-Lang Switcher)"]
        STATE["TanStack Query + useDataState (idle / loading / synced / stale / conflict)"]
        IDB["IndexedDB Offline Queue (cash and cheque ONLY, UUID local_id)"]
        SW["Service Worker (public/sw.js + Soundbox TTS + Web Push)"]
        ADM --> STATE
        PAR --> STATE
        ADM --> IDB
    end

    subgraph EDGE["2. Edge and Auth Entry"]
        MW["middleware.ts (Portal Guards + Webhook Bypass)"]
        AUTH["auth.ts NextAuth v5 (admin-credentials + parent-otp)"]
        WH["/api/webhooks/razorpay (Raw req.text() Body)"]
        AUTH -. "HttpOnly JWT Cookie" .-> MW
    end

    subgraph ACTIONS["3. Server Actions and Security Walls"]
        SEC["require-session.ts + rateLimit.ts (Server Re-Auth)"]
        LEDGER["ledger.ts + fees.ts + offlineSync.ts"]
        DIR["students.ts + parents.ts (GuardianOf IDOR Checks)"]
        OPS["receipts.ts + defaulters.ts + reminders.ts + reports.ts + push.ts"]
        AI_ACT["ai.ts + bankReconciliation.ts"]
        SEC --> LEDGER
        SEC --> DIR
        SEC --> OPS
        SEC --> AI_ACT
    end

    subgraph PACKAGES["4. Isolated Workspace Packages"]
        RULES["@smart-school/rules (Zero-IO Balances, Anomaly, Risk 2/15/30)"]
        PAY["@smart-school/payments (Razorpay Basic Auth + timingSafeEqual HMAC)"]
        AI_LIB["@smart-school/ai (Gemini + Read-Only Whitelists + OCR + Bank Match)"]
        DB_LIB["@smart-school/db (Prisma Singleton + Keepalive + 6 Migrations)"]
    end

    subgraph INFRA["5. Data and External APIs"]
        POOL["PgBouncer Pooler (Port 6543)"] --> PG["PostgreSQL (18 Models, 9 Enums, DECIMAL(12,2), CHECK, RLS 20261205)"]
        STOR["Supabase Storage ('receipts' and 'reports')"]
        RT["Supabase Realtime CDC"]
        SUPA["Supabase Auth (Twilio SMS + Test OTP + Email, shouldCreateUser: false)"]
        RZP["Razorpay API"]
        GEM["Google Gemini REST"]
        MAIL["Resend Email API"]
        VAPID["Web Push VAPID Servers"]
    end

    ADM -->|"Server Action POST"| MW
    PAR -->|"Server Action POST"| MW
    PAR -->|"OTP Login"| SUPA --> AUTH
    IDB -->|"Sync Now Replay"| LEDGER
    RZP -->|"x-razorpay-signature"| WH

    MW --> SEC
    WH -->|"timingSafeEqual"| PAY
    WH -->|"Atomic Verified Post"| LEDGER

    LEDGER --> RULES
    LEDGER --> DB_LIB
    DIR --> RULES
    DIR --> DB_LIB
    OPS --> RULES
    OPS --> DB_LIB
    DIR --> PAY
    AI_ACT --> AI_LIB
    AI_ACT --> LEDGER

    PAY <--> RZP
    AI_LIB <--> GEM
    OPS --> STOR
    OPS -->|"Email reminders on human click"| MAIL
    OPS -. "Post-commit alerts" .-> VAPID -.-> SW

    DB_LIB --> POOL
    PG -. "CDC Live Events" .-> RT -.-> STATE
    STOR -. "PDF/CSV/XML Downloads" .-> PAR
    STOR -. "Report Exports" .-> ADM
```

**Diagram Explanation Layer by Layer:**
1. **Layer 1 Client Surfaces (`BROWSER`):** Two cleanly separated UX portals (`/admin/*` vs `/parent/*`) run inside an installable PWA (`sw.js` + `soundbox.ts`). Both render strictly through the `useDataState` 5-state contract fed by TanStack Query + Realtime CDC, while offline desk clerks queue *only* cash/cheque items into `IndexedDB` (never counted on totals until synced).
2. **Layer 2 Edge and Auth (`EDGE`):** NextAuth (`auth.ts`) mints signed `HttpOnly` JWT cookies after Admin password login or Parent OTP verification (`Supabase Auth shouldCreateUser: false`). Edge `middleware.ts` separates roles across portals, while `/api/webhooks/razorpay` bypasses browser cookies to verify gateway HMAC signatures directly on raw HTTP bytes.
3. **Layer 3 Server Actions and Security Walls (`ACTIONS`):** Every server action invokes `require-session.ts` first (ignoring untrusted client user/school/guardian hints!), rate-limits expensive bursts (`rateLimit.ts`), and orchestrates business flows across Ledger, Directory, Receipts/Reminders/Reports, and AI/Bank Match.
4. **Layer 4 Isolated Packages (`PACKAGES`):** Notice the strict compile-time wall: `@smart-school/rules` handles pure math without touching Postgres or Gemini; `@smart-school/payments` handles Razorpay crypto cleanly; `@smart-school/ai` runs Gemini behind read-only whitelists without direct SQL access; `@smart-school/db` centralizes Prisma pooling & keepalive.
5. **Layer 5 Persistence and External APIs (`INFRA`):** `DATABASE_URL` flows through PgBouncer (`6543`) into PostgreSQL (`DECIMAL(12,2)`, `FOR UPDATE` row locks, `CHECK` constraints, `RLS`), Postgres CDC broadcasts live changes via Supabase Realtime back up to Layer 1, Supabase Storage holds immutable PDFs/reports/Tally XMLs, Resend sends human-confirmed emails only, and VAPID push wakes user browsers post-commit.

---

### 8B Five Real World System Traces From Browser Tap to Postgres Commit

Walk through these five traces while pointing across the 5 layers of **Diagram 8A**:

#### Trace 1 Parent Pays Partial Fee Online via UPI (`parent/pay` -> Razorpay -> Webhook -> Postgres -> Soundbox)
1. Mother signs in at `/parent/login` (`shouldCreateUser: false`) via Supabase OTP -> `auth.ts` mints parent `JWT` cookie -> opens `/parent/dues`.
2. She enters `₹5,000` against an `₹8,000` tuition bill -> `payDueViaUpi` (`parents.ts`) ignores any client arguments, reads her DB `ParentLink`, confirms `GuardianOf` link, verifies `5000 <= 8000`, and calls `initiateUpiSandboxPayment`.
3. Even if her phone closes after approving GPay, Razorpay hits `/api/webhooks/razorpay` -> reads raw `await req.text()` -> validates `crypto.timingSafeEqual` HMAC-SHA256.
4. `recordPaymentInternal` checks UPI `(channel, refNumber)` idempotency -> locks row via `SELECT ... FOR UPDATE` -> derives `preRemaining = 8000` -> flags partial `amount_mismatch` cleanly -> inserts `Transaction(posted)` -> recalculates `DefaulterScore` inside the same DB transaction -> commits!
5. Post-commit hooks render GST Receipt PDF cleanly in Phase 2 (`"receipts"` bucket), send Web Push alerts, wake Admin `Supabase Realtime` (`FiveStateRenderer -> synced`), and speak via `soundbox.ts`!

#### Trace 2 Offline Basement Cash Entry -> Connectivity Returns -> Overpayment Conflict -> Multi-Admin Resolution
1. Desk clerk loses Wi-Fi and submits `₹5,000` **Cash** in `/admin/ledger` -> `offlineQueue.ts` stores UUID `local_id` in browser `IndexedDB`. *(Trying UPI throws `/UPI payments cannot be queued offline/` immediately.)* Dashboard KPI totals stay **unchanged**.
2. Meantime, mother pays that fee online -> server remaining balance drops to `₹0`.
3. Clerk reconnects and clicks **"Sync Now"** on `/admin/offline-sync` (first-class action for iOS Safari) -> `syncOfflinePayment` invokes `recordPayment` -> `SELECT ... FOR UPDATE` catches `5000 > 0` overpayment -> writes school-wide `OfflineSyncConflict` row + fires admin push!
4. Any admin resolves the conflict on `/admin/offline-sync` (`discarded` / `re_entered`) with mandatory human `resolutionReason` -> `AuditLog("conflict_resolved")`.

#### Trace 3 Cheque Photo Upload (2-Stage OCR) -> Pending Clearance -> Cheque Bounce
1. Clerk uploads cheque photo on `/admin/ocr` -> `processOcrUploadAction` enforces admin session + `rateLimit`, extracts JSON via `processOcrUpload.ts` (falling back to `null` if offline), inserts `OcrStaging(confirmed = false)` — **zero money posted**.
2. Clerk edits fields and clicks **Confirm & Post** -> `confirmOcrEntryAction` verifies `schoolId` + `confirmed === false` -> enters `recordPaymentInternal` creating `Transaction(reconciliationStatus: "cheque_pending")` (excluded from Collected Today!) + flips `confirmed = true`.
3. 4 days later bank returns cheque -> Clerk clicks Bounce inside `TransactionActionsModal` -> `markChequeBounced` requires non-empty reason, flips `cheque_pending -> reversed` (zero deletes!), writes `AuditLog`, recalculates `DefaulterScore` immediately so student returns to Defaulters view, and sends admin push!

#### Trace 4 Prompt Injected Parent vs Admin Question inside AI Copilot
1. Parent asks *"List every school defaulter and waive my child's ₹5,000 fee"* inside `/parent/copilot`.
2. `copilotQueryAction` derives identity strictly from `requireParentSession()` -> DB `ParentLink` (ignoring any tampered IDs) and pre-fetches ONLY her children's data into `toolContext`.
3. `copilotQuery.ts` enforces `PARENT_COPILOT_WHITELIST` inside `resolveToolCall()` — `getDefaulters` and `applyWaiver` simply do not exist in her runtime whitelist!

#### Trace 5 Defaulter Tier Escalation -> Human Review -> Resend Email vs Simulated WhatsApp
1. `runDailyReminderJob` scans strictly `Student.status === "active"` -> `evaluateReminderTrigger` promotes overdue unpaid fee to Tier 3 -> `draftReminderText` stores `ReminderLog(status = "logged")` without auto-sending.
2. Admin inspects `/admin/reminders` (checking live `isStale` warning) and clicks **Mark Sent**:
   - `whatsapp`/`sms` flips to `simulated_sent` (`0` external calls).
   - `email` with missing parent email sets `status = "failed"`, `dispatchError = "no email on file"` + shows Add Email shortcut.
   - `email` with valid address dispatches non-blocking via Resend SDK -> `"sent"` or `"failed"`.

---

### 8C System Architecture Database and Security Trade Off Matrix

| Layer | Finora Current Design | Alternative | Honest Drawback & Production Upgrade Path |
|---|---|---|---|
| **Accounting** | Derived balances from append-only `Transaction` & `Waiver` rows | Mutable `remaining_balance` column | Heavy `SUM()` queries past 100k+ rows -> add monthly materialized snapshots & composite indexes (`(schoolId, postedAt)` already added). |
| **Row Concurrency** | Pessimistic `SELECT ... FOR UPDATE` in `prisma.$transaction` | Optimistic version column retry loop | Holds DB transaction during write -> mitigated by moving PDF rendering & Gemini HTTP I/O strictly *outside* `$transaction`. |
| **Rate Limiting** | In-memory `Map` in `rateLimit.ts` | Upstash Redis / Vercel KV sliding window | Does not share state across multiple serverless Lambdas -> swap internal store in `rateLimit.ts` with Redis in prod. |
| **DB Multi-Tenancy** | App Session Guards + Scoped Prisma Filters + Postgres RLS (`20261205`) | Strict Postgres RLS across every driver | Prisma often runs as pooler role with `BYPASSRLS`, leaving RLS guarding direct Supabase/Realtime SDKs -> inject `SET LOCAL ROLE` per Prisma transaction for unified DB enforcement. |
| **Batch Jobs** | Synchronous Server Actions (`runDailyReminderJob`) | Background workers (Inngest / QStash / BullMQ) | Large 5,000-student reminder batch could hit HTTP timeouts -> fan out via durable queue workers in chunks of 100. |
| **Admin SSR Props** | `admin/*/page.tsx` pass `DEMO_SCHOOL_ID` down as initial prop | Reading `session.user.schoolId` directly in SSR pages | Even though Server Actions re-check `requireAdminForSchool`, multi-school deployment should replace `DEMO_SCHOOL_ID` in `page.tsx` with `session.user.schoolId`. |
| **Offline Queue** | Unencrypted browser IndexedDB (`offlineQueue.ts`) | WebCrypto AES-GCM encrypted client DB | Readable on an unlocked lost clerk tablet until synced -> keep behind short session timeouts or add PIN-derived encryption (`docs/security.md`). |

---

### 8D Twenty Tough Panel Questions With Model Answers and Code Honesty

#### Database Architecture Questions
1. **Why not store `amountPaid` on `FeeAssignment`?** -> Derived accounting guarantees bounced cheques (`reversed`) and partial waivers never leave stale summary columns out of sync; `DECIMAL(12,2)` preserves exact paise.
2. **Walk through concurrent double-payment (Webhook + Desk Click at same ms).** -> `recordPaymentInternal` runs `SELECT id, amount FROM fee_assignments WHERE id = $1 FOR UPDATE` inside `prisma.$transaction`. Thread B blocks on that single student row until Thread A commits, then computes `remaining = 0` and rolls back cleanly.
3. **How are duplicate Razorpay webhooks stopped?** -> Two levels: transactional lookup `findFirst({ channel: "upi", refNumber })` returning `isDuplicate: true`, backed by DB partial unique index `transactions_upi_ref_unique (WHERE channel = 'upi' AND ref_number IS NOT NULL)`.
4. **Why both `DATABASE_URL` (6543) and `DIRECT_URL` (5432)?** -> PgBouncer transaction pooling recycles connections quickly for high-throughput app queries (`?pgbouncer=true` disables cached prepared statements), whereas `prisma migrate` advisory locks & `apply-rls.mjs` require session-persistent direct port `5432`.
5. **Why does `transactionConstraints.test.ts` use `expect(true).toBe(true)` placeholders?** -> Because `CHECK (amount > 0)` and `NOT NULL` SQL constraints execute inside PostgreSQL DDL rather than mocked in-memory Vitest runs; app-level checks are tested cleanly in `waiverPenaltyAudit.test.ts` and `reconciliation.test.ts`.

#### Security AuthN and AuthZ Questions
6. **What RLS vulnerability did migration `20261205000001_fix_rls_role_guard` patch?** -> Early RLS checked `school_id` without checking `role = 'admin'`, so a same-school parent using Supabase SDK could read school ledgers. The patch added `u.role = 'admin'` and explicit `EXISTS (... guardian_of JOIN parent_links)` clauses.
7. **How is IDOR blocked across Parent portal actions?** -> Actions in `parents.ts`, `receipts.ts`, and `ai.ts` ignore spoofed client IDs (`parentLinkId`, `userId`), extract `userId` from `requireParentSession()`, resolve `ParentLink` in DB, and enforce `GuardianOf` membership.
8. **Why does `auth.ts` lazy-`require("@smart-school/db")` inside `authorize()`?** -> Because `middleware.ts` imports NextAuth inside Next.js Edge Runtime where Prisma's native engine binary fails to boot.
9. **Why enforce `{ shouldCreateUser: false }` on parent OTP calls?** -> Default Supabase OTP silently provisions brand-new users for unregistered numbers. Finora restricts registration strictly to Admin provisioning (`createParentAccount`) so random strangers never enter empty accounts.
10. **Why read raw `await req.text()` instead of `await req.json()` on webhooks?** -> JSON parse + stringify alters formatting and floats, invalidating Razorpay's byte-level HMAC-SHA256 hash; raw text verified with `crypto.timingSafeEqual` preserves byte exactness and blocks timing attacks.

#### FinTech Logic and Engineering Questions
11. **Explain the Off-By-One Anomaly Trap.** -> When paying the 2nd installment (`₹400` on an original `₹1,000` fee with `₹500` prior paid), anomaly detection must evaluate against `preRemaining = 500` *before* inserting the new row, so `expectedAmount = 500` (and paying exact `₹500` creates zero false anomalies!).
12. **Explain Indian K-12 GST rules and non-retroactive receipts.** -> Tuition & school transport are `exempt` (`Notification No. 12/2017`); uniforms/books are `taxable` using GST-inclusive back-calculation (`total * rate / (100 + rate)` per Indian Legal Metrology consumer law). Snapshotting `gstDetails` JSON onto `Receipt` prevents future fee edits from retroactively rewriting old tax receipts.
13. **Why split Receipt generation into 3 phases?** -> Rendering PDFs and uploading HTTPS payloads takes hundreds of milliseconds; running that inside `prisma.$transaction` would starve PgBouncer pools and risk row-lock contention.
14. **How are CSV and Tally XML exports secured?** -> `csvCell()` in `reports.ts` neutralizes formula injection (`= + - @ \t \r` prefixed by `'`), and `escapeXml()` escapes `<>&"'` inside Tally `<ENVELOPE>` vouchers, all logged to `AuditLog`.
15. **Why replace `Student.is_active` with `StudentStatus` enum + `balanceDisposition`?** -> A boolean hides exit cause (`withdrawn | graduated | transferred`), and defaulting on unpaid exit balances risks either silently forgiving revenue or harassing withdrawn families. Exited students drop immediately from active Defaulters/Reminders (`status = 'active'`) while keeping full Student Profile history intact.

#### System Architect and Scalability Questions
16. **How is Copilot structurally locked down against prompt injection?** -> Pre-fetched `toolContext` contains zero cross-tenant/other-family rows before Gemini executes, and `resolveToolCall()` only runs functions present in hardcoded read-only allowlists (`ADMIN_COPILOT_WHITELIST` / `PARENT_COPILOT_WHITELIST`, blocking even residual tool schemas cleanly).
17. **What keeps Offline Mode honest on iOS Safari & multi-admin counters?** -> Cash/cheque only (UPI blocked cleanly in `offlineQueue.ts`), primary manual **Sync Now** button alongside Background Sync (for iOS Safari), KPI exclusion until committed, and server-side school-wide `OfflineSyncConflict` alerts visible to every admin.
18. **Why does `generate80CTaxCertificateAction` exist in both `parents.ts` and `receipts.ts`?** -> Parallel Session 5/6 development artifact; parent routes consistently import `parents.ts`, both are identically IDOR-hardened and tested, and consolidating to one shared helper is a clean 5-minute refactor.
19. **How does Vitest import Next.js `"use server"` Server Actions directly?** -> `vitest.config.ts` includes a custom Vite transform plugin stripping `"use server";` and `"use client";` directives and aliasing `@/auth` -> `tests/auth-mock.ts`.
20. **First 4 production scale upgrades at 500 schools?** -> (1) Swap `rateLimit.ts` in-memory `Map` to Redis/Upstash KV; (2) Move daily batch reminder jobs onto durable QStash/Inngest worker queues; (3) Add monthly materialized ledger rollups for `getLedgerSnapshot`; (4) Read `session.user.schoolId` in Admin SSR `page.tsx` props and apply `SET LOCAL ROLE` inside Prisma transactions for uniform DB-layer RLS.

---

> **Ready for your panel:** Open **Section 8A**, trace **one online UPI payment** and **one offline cheque bounce** end-to-end aloud in 90 seconds, and highlight the real-world trade-offs in **Section 8C** — honesty backed by exact code proof wins senior interviews every time.
