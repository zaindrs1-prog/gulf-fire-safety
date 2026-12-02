# ShieldFlow Gulf

**Fire Safety. Engineering. Compliance. Simplified.**

ShieldFlow Gulf is an all-in-one Fire & Life Safety (FLS), Mechanical Engineering, Inspection, Asset Management, Annual Maintenance Contract (AMC), Quotation/Invoicing, and Engineering Calculation platform tailored for contractors and facilities management companies across the GCC (UAE, KSA, Qatar, Kuwait, Oman, Bahrain).

## Included in This Repository

- `index.html` — Ready-to-run standalone interactive web application (also saved as `shieldflow-gulf-app-v2.html`) featuring:
  - Multi-organization GCC switcher (UAE, KSA, Qatar) with local currency and VAT rates
  - English (`LTR`) and Arabic (`RTL`) interface toggle
  - Metric (`LPM / bar / m`) and Imperial (`GPM / PSI / ft`) engineering unit conversion
  - Dashboard & AMC Renewal Radar (30/60/90-day expiry filtering + Deficiency & Rectification queue)
  - Asset Registry & live QR Code generator
  - NFPA Field Inspection checklist with auto-deficiency logging & digital signature pads
  - Mechanical & Fire Engineering Calculators (NFPA 20 Fire Pump TDH, NFPA 10 Extinguisher Coverage, NFPA 2001 Clean-Agent Estimator, NFPA 92 Stairwell Pressurization)
  - AMC Quotations & VAT Invoices module with one-click quote-to-invoice conversion
  - Printable Civil Defense-ready Contractor Compliance Report
- `AGENTS.md`, `DEVELOPMENT_PLAN.md`, `PROGRESS.md` — Architecture, governance, and phased roadmap documentation
- `package.json` & `.env.example` — Next.js + Supabase + Stripe production project templates
- `supabase/migrations/20261201000001_initial_schema_and_rls.sql` — Multi-tenant PostgreSQL schema with Row-Level Security (RLS)
- `lib/` & `types/` — Core TypeScript RBAC permissions, Zod validation schemas, and canonical SI hydraulic engineering engine

## Quick Preview (GitHub Pages or Local Browser)

1. Open `index.html` directly in any modern browser, or
2. In your GitHub repository, go to **Settings → Pages**, set **Source** to `Deploy from a branch`, choose `main` and `/ (root)`, and click **Save** to get a live hosted link.
