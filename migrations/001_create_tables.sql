-- 001_create_tables.sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);
CREATE TABLE IF NOT EXISTS organizations ( id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name TEXT NOT NULL, billing_info JSONB, created_at TIMESTAMP DEFAULT now() );
CREATE TABLE IF NOT EXISTS packages ( id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name TEXT NOT NULL, price BIGINT NOT NULL, deliverables JSONB, duration_days INTEGER, revision_limit INTEGER, created_at TIMESTAMP DEFAULT now() );
CREATE TABLE IF NOT EXISTS orders ( id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID, package_id UUID, amount BIGINT, status TEXT, invoice_url TEXT, payment_provider_id TEXT, created_at TIMESTAMP DEFAULT now() );
CREATE TABLE IF NOT EXISTS projects ( id UUID PRIMARY KEY DEFAULT gen_random_uuid(), order_id UUID, org_id UUID, title TEXT, brief TEXT, status TEXT, start_date DATE, due_date DATE, created_at TIMESTAMP DEFAULT now() );
CREATE TABLE IF NOT EXISTS deliverables ( id UUID PRIMARY KEY DEFAULT gen_random_uuid(), project_id UUID, title TEXT, type TEXT, status TEXT, version_current_id UUID, due_date DATE, created_at TIMESTAMP DEFAULT now() );
CREATE TABLE IF NOT EXISTS deliverable_versions ( id UUID PRIMARY KEY DEFAULT gen_random_uuid(), deliverable_id UUID, file_url TEXT, caption TEXT, uploader_id UUID, created_at TIMESTAMP DEFAULT now() );
CREATE TABLE IF NOT EXISTS revisions ( id UUID PRIMARY KEY DEFAULT gen_random_uuid(), deliverable_id UUID, requested_by UUID, notes TEXT, status TEXT, created_at TIMESTAMP DEFAULT now() );
