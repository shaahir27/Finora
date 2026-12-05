-- Migration: Fix RLS admin role guard and add documented USER contact constraints
-- Reference: docs/security.md, docs/database_design.md

-- 1. Fix critical RLS helper bug: parents ALSO have rows in "users" with school_id.
--    Without `AND role = 'admin'`, a parent satisfies admin-only policies.
CREATE OR REPLACE FUNCTION rls_current_user_school_id()
RETURNS text AS $$
  SELECT school_id
  FROM "users"
  WHERE id::text = auth.uid()::text
    AND role = 'admin';
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- 2. Enforce documented USER contact invariant at DB level (docs/database_design.md §USER):
--    - admin must have non-null email
--    - parent must have at least one of email or phone
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'users_role_contact_check'
  ) THEN
    ALTER TABLE "users"
      ADD CONSTRAINT "users_role_contact_check" CHECK (
        ("role" = 'admin' AND "email" IS NOT NULL)
        OR ("role" = 'parent' AND ("email" IS NOT NULL OR "phone" IS NOT NULL))
      );
  END IF;
END $$;
