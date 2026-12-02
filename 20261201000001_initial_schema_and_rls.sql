-- ShieldFlow Gulf — Initial Multi-Tenant Schema & Row-Level Security
BEGIN;

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE public.gcc_country AS ENUM ('UAE', 'KSA', 'QAT', 'KWT', 'OMN', 'BHR');
CREATE TYPE public.gcc_currency AS ENUM ('AED', 'SAR', 'QAR', 'KWD', 'OMR', 'BHD', 'USD');
CREATE TYPE public.unit_system AS ENUM ('metric', 'imperial');
CREATE TYPE public.org_role AS ENUM ('org_admin', 'lead_engineer', 'site_inspector', 'finance_amc', 'client_viewer');
CREATE TYPE public.membership_status AS ENUM ('invited', 'active', 'suspended');
CREATE TYPE public.subscription_tier AS ENUM ('trial', 'starter', 'professional', 'enterprise');
CREATE TYPE public.subscription_status AS ENUM ('trialing', 'active', 'past_due', 'canceled', 'paused');

CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  trade_license_no TEXT NOT NULL,
  civil_defense_grade TEXT,
  country public.gcc_country NOT NULL DEFAULT 'UAE',
  city TEXT NOT NULL,
  email TEXT NOT NULL,
  vat_rate_percent NUMERIC(5,2) NOT NULL DEFAULT 5.00,
  subscription_tier public.subscription_tier NOT NULL DEFAULT 'trial',
  subscription_status public.subscription_status NOT NULL DEFAULT 'trialing',
  default_currency public.gcc_currency NOT NULL DEFAULT 'AED',
  preferred_language TEXT NOT NULL DEFAULT 'en',
  default_unit_system public.unit_system NOT NULL DEFAULT 'metric',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

COMMIT;
