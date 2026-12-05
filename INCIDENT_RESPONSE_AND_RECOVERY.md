# Ellixorrr Incident Response and Recovery Runbook

Date: 2026-11-25  
Status: Prepared from source evidence; live platform, Supabase, DNS, SMTP, monitoring, and backup procedures still require authorized verification.

This runbook deliberately does not invent on-call names, phone numbers, RTO/RPO targets, vendor support entitlements, or rollback capabilities. Replace only the bracketed owner fields with information confirmed by the business owner. Never place credentials, service-role keys, raw customer data, or full error payloads in tickets, chat, screenshots, or logs.

## 0. Shared rules

1. Preserve evidence before changing state: timestamp, affected route, request method, HTTP status, correlation/request id if the platform provides one, and last known good deployment identifier.
2. Use the narrowest safe containment first: disable or roll back a bad deployment only after the platform's rollback procedure is confirmed.
3. Do not edit production rows manually unless an authorized data-repair procedure exists and has been approved.
4. Do not use the service-role key from a browser, client component, CI log, or shared document.
5. Do not paste Supabase/auth errors verbatim if they may contain emails, tokens, or customer details; map them to allowlisted feedback codes in application logs.
6. Keep a written timeline of detection, decision, action, and verification.
7. If customer data may be exposed, stop broad access, preserve logs, and escalate to the authorized data owner immediately.

Escalation owners to confirm before launch:

- Application owner: `[authorized application owner]`
- Supabase/project owner: `[authorized Supabase owner]`
- Hosting/DNS owner: `[authorized hosting owner]`
- Email/SMTP owner: `[authorized email owner]`

## 1. Application unavailable

**Symptoms:** homepage or portal returns 5xx, blank page, or hangs; monitoring/alert reports outage.

**Checks**

- Confirm whether the failure affects all routes or only `/dashboard`, `/admin`, or auth routes.
- Check hosting platform status and current deployment revision.
- Check whether the origin responds over HTTPS and whether Cloudflare/proxy shows an error.
- Confirm the build used the correct `NEXT_PUBLIC_*` values for the target environment.

**Containment and recovery**

- If a recent deployment correlates with onset, roll back using the hosting platform's verified rollback procedure.
- If no rollback is available, redeploy the last known good commit/archive after confirming environment variables.
- If the failure is configuration-related, correct the deployment environment and rebuild; remember that `NEXT_PUBLIC_*` values are inlined at build time.
- If the platform is healthy but DNS/SSL is failing, follow scenario 9.

**Verify**

- `/en`, `/hi`, `/mr` return expected localized homepages.
- `/robots.txt` and `/sitemap.xml` match current source expectations.
- No console errors or failed critical requests on public routes.
- Portal routes redirect anonymous users to safe localized auth destinations.

## 2. Database connection failure

**Symptoms:** enquiries fail, login fails, profile/portal reads fail, or server logs show connection/auth errors.

**Checks**

- Confirm the Supabase project URL and publishable key belong to the intended environment.
- Check Supabase service status and project pause/usage alerts through the authorized dashboard.
- Confirm whether the failure affects both anonymous enquiry inserts and authenticated reads.
- Check the privacy-safe enquiry diagnostics for allowlisted codes only.

**Containment and recovery**

- Do not retry with the service-role key in application code.
- If the project is paused or over quota, escalate to the Supabase owner.
- If a migration was just applied, correlate timing and use the migration's documented rollback guidance only under authorized supervision.
- If credentials are wrong, set the correct build-time values and redeploy; do not print them.

**Verify**

- Public enquiry submission succeeds in staging/authorized test environment.
- Authenticated customer can read only their own projects.
- Admin can read enquiries and projects.
- No raw database error text appears in UI or logs.

## 3. Authentication failure

**Symptoms:** users cannot log in, sessions expire unexpectedly, admins are redirected incorrectly, or recovery links fail.

**Checks**

- Verify Supabase Auth Site URL and Redirect URL allowlist include the final app origin and all localized reset paths.
- Verify whether email confirmation is required and whether test accounts are confirmed.
- Check role-aware redirect behavior: admins should not be bounced through customer-only gates.
- Check that proxy/session cookie refresh is working and cookies are not blocked by domain mismatch.

**Containment and recovery**

- Temporarily route affected users to the public contact channels only if auth remains unsafe; do not disable RLS.
- Correct Auth URL configuration and redeploy if `NEXT_PUBLIC_APP_URL` or canonical origin changed.
- For a user-specific role problem, have an authorized operator inspect the profile role through a secure path; never accept a client-supplied role.
- For stuck sessions, ask the user to sign out and sign in again after the fix; do not paste tokens into support tickets.

**Verify**

- Login, logout, forgot-password, and reset-password flows work with authorized accounts.
- Anonymous users cannot access `/dashboard` or `/admin`.
- Customers cannot access `/admin`.
- Safe redirect codes remain unchanged and no off-site redirect is accepted.

## 4. Contact form failure

**Symptoms:** enquiry form shows generic failure, submission does not appear in admin, or diagnostics report an allowlisted failure code.

**Checks**

- Confirm the public Supabase environment values in the deployed build.
- Check the privacy-safe diagnostic code and bounded status only.
- Verify `enquiries` table RLS and INSERT policy, especially `status = 'new'` and caller-owned/null `customer_id`.
- Confirm the admin enquiries page can read new rows.

**Containment and recovery**

- Keep the public WhatsApp/email contact channels visible; do not expose raw error messages.
- If RLS/policy drift is found, have the Supabase owner restore the verified `003` policy set.
- If validation rejects legitimate input, fix the Zod schema in a reviewed change and re-run tests; do not loosen validation blindly.

**Verify**

- An authorized test submission creates exactly one enquiry with `status = 'new'`.
- Admin sees the enquiry and can update its status.
- No submitted values or raw errors appear in logs.

## 5. Customer data access issue

**Symptoms:** customer sees another customer's project, admin cannot access authorized data, or a profile shows unexpected role/email.

**Checks**

- Confirm app-side owner scoping in dashboard project reads and detail routes.
- Confirm RLS policies on `profiles`, `projects`, `project_updates`, and `enquiries`.
- Confirm profiles role was not set from client input.
- Confirm auth email is preferred over submitted profile email.

**Containment and recovery**

- Restrict access to affected routes if owner isolation is uncertain.
- Escalate to the data owner; preserve evidence without copying personal data into tickets.
- Correct only the specific policy or row under an approved data-repair procedure.
- Never fix isolation by exposing data through an unauthenticated admin endpoint.

**Verify**

- Customer A cannot read Customer B's project by direct URL.
- Admin can perform authorized operations.
- Profile role and email remain server-verified.
- No role escalation is possible through signup or profile update.

## 6. Unauthorized access or privilege escalation

**Symptoms:** unknown admin access, unexpected role change, suspicious auth activity, or anonymous access to private routes.

**Checks**

- Review auth provider logs through authorized access.
- Check profile roles for unexpected `admin` values.
- Check whether `public.is_admin()` and protective triggers exist and are active.
- Check whether any new permissive INSERT/SELECT policy appeared.

**Containment and recovery**

- Revoke suspicious sessions using the authorized auth/admin process.
- Disable or correct the offending policy/trigger immediately under approved change control.
- If a deployment introduced the issue, roll back to the last known good revision.
- Preserve evidence and escalate to the application and data owners.

**Verify**

- Only authorized accounts hold `admin`.
- Anonymous and customer requests to `/admin` are denied.
- Owner isolation and RLS checks pass.
- A fresh login does not restore the unauthorized privilege.

## 7. Deployment regression

**Symptoms:** new release breaks layout, routing, metadata, or workflow after deployment.

**Checks**

- Compare deployed revision with the last known good revision.
- Re-run the local gates and browser QA against the deployed commit.
- Check `/robots.txt`, `/sitemap.xml`, canonical tags, and localized routes for drift.
- Check deployment environment variables for the target build.

**Containment and recovery**

- Use the hosting platform's verified rollback procedure; do not assume one exists.
- If rollback is unavailable, redeploy the last known good archive with the correct environment.
- Keep the incident record tied to the exact commit/archive, not a fuzzy timestamp.

**Verify**

- Public and private route behavior matches the known good release.
- Seven-viewport QA and axe checks pass on the redeployed build.
- No stale `Disallow: /` robots response remains if public indexing is intended.

## 8. Domain or SSL failure

**Symptoms:** certificate warning, DNS resolution failure, redirect loop, or wrong canonical origin.

**Checks**

- Resolve DNS read-only and confirm expected A/AAAA/CNAME records.
- Inspect HTTPS response headers and certificate validity through read-only tooling.
- Confirm the app origin used for auth redirects and canonical metadata.
- Check whether Cloudflare/proxy settings or hosting custom domain configuration changed.

**Containment and recovery**

- Do not change DNS records without the authorized DNS owner.
- If SSL issuance is pending, escalate to the hosting/DNS owner and avoid telling users to bypass certificate warnings.
- If canonical origin changed, update `NEXT_PUBLIC_SITE_URL` for a new build and update static `public/llms.txt`.

**Verify**

- HTTPS resolves without warnings.
- Canonical, hreflang, sitemap, robots, and `llms.txt` all agree on the final origin.
- Auth redirect URLs include the final origin.

## 9. Backup restoration

No backup schedule, retention policy, restore test, or RTO/RPO target is proven by the repository. Do not claim restorability until the hosting/Supabase owner confirms and tests it.

**Before an incident**

- Record where backups live, who can restore them, retention window, and last successful restore-test date.
- Confirm whether backups cover database only, deployment source only, or both.
- Store restoration credentials outside application code and incident chats.

**During recovery**

1. Declare the intended recovery point with the data owner.
2. Stop writes to the affected system if safe and authorized.
3. Restore into an isolated target first where the platform supports it.
4. Verify row counts, critical records, RLS/policies, and application connectivity.
5. Only then redirect production traffic or resume writes.

**Verify**

- Authenticated customer/admin QA passes against the restored environment.
- Enquiry and project data are intact to the approved recovery point.
- No restoration credentials or copied customer data appear in tickets or logs.

## 10. Escalation and recovery completion

Escalate immediately when any of the following is true: suspected data exposure, unauthorized admin access, inability to verify owner isolation, payment/legal/financial implications, or an outage exceeding the owner's tolerance.

An incident is resolved only when:

- Symptoms are gone and verification steps above pass.
- The last known good revision and environment are recorded.
- Root cause and corrective action are written without secrets or personal data.
- Monitoring/alerting is adjusted if the incident was undetected or noisy.
- The incident owner signs off using `[authorized application owner]`.
