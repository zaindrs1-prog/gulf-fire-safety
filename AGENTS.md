# AGENTS.md — ShieldFlow Gulf Engineering & Security Rules

## 1. Multi-Tenancy & Authorization
- Every tenant-scoped database table MUST contain `org_id UUID NOT NULL REFERENCES organizations(id)` and have Row-Level Security (`ENABLE ROW LEVEL SECURITY`) active.
- Never trust client-provided `org_id` alone; verify active `organization_members` membership on the server and enforce via PostgreSQL RLS policies.
- Never use `user_metadata` from Supabase Auth for authorization decisions; roles and memberships live exclusively in `organization_members` and `platform_admins`.
- Client Portal users (`client_viewer`) may only query rows explicitly linked to `client_id` entries granted in `client_access_permissions`.
- Inspectors (`site_inspector`) cannot approve their own inspections (`inspector_id <> reviewer_id`) unless an organization-level override policy is explicitly enabled by an `org_admin`.

## 2. Secrets & Storage
- Never import `SUPABASE_SERVICE_ROLE_KEY` or `STRIPE_SECRET_KEY` in client components or `'use client'` modules.
- All logos, stamps, signatures, deficiency photos, contracts, and generated PDFs must reside in private Supabase Storage buckets and be served via short-lived signed URLs after membership verification.

## 3. Engineering & Regulatory Integrity
- All engineering calculators must live inside `lib/engineering/` as pure, deterministic TypeScript functions using canonical SI units internally (`m`, `m3/s`, `Pa`, `K`, `kg`).
- Never invent NFPA or GCC Civil Defense constants, acceptance thresholds, or chemical coefficients.
- All engineering calculation outputs must be marked `preliminary` until reviewed and signed off by an authorized `lead_engineer`.
- Never represent generated contractor PDF reports as official government or Civil Defense certificates.
- Approved inspection reports are immutable; edits require creating a new revision record.
