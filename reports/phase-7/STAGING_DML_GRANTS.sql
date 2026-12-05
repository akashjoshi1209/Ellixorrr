-- Phase 7 staging-only corrective grants.
--
-- The ellixorrr-staging project was created with
-- "Grant API access to new tables automatically" = false. The baseline schema
-- therefore has RLS policies but no table-level DML privileges for the API
-- roles. Supabase's normal defaults grant these privileges while RLS continues
-- to determine which rows are visible or mutable.
--
-- This file is applied only to the staging project. It does not change
-- production, does not disable RLS, and does not bypass any policy.

grant select, insert, update, delete on public.profiles to anon, authenticated, service_role;
grant select, insert, update, delete on public.projects to anon, authenticated, service_role;
grant select, insert, update, delete on public.project_updates to anon, authenticated, service_role;
grant select, insert, update, delete on public.enquiries to anon, authenticated, service_role;

-- Confirm the effective table privileges after the grants.
select table_name, grantee,
       string_agg(privilege_type, ', ' order by privilege_type) as privileges
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('profiles', 'projects', 'project_updates', 'enquiries')
group by table_name, grantee
order by table_name, grantee;
