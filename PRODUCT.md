# Ellixorrr Product Scope

## Purpose

Ellixorrr is a digital-services website for a business that offers websites,
applications, automations, and connected custom solutions. The public site
explains the offer and provides contact routes; authenticated areas let
customers follow their work and admins operate the enquiry and project
pipeline.

This document describes the implemented product, not a marketing forecast.
No client logos, testimonials, certifications, partnerships, performance
statistics, or completed-project outcomes are asserted by the source.

## Service catalog

The canonical service values are stored in `src/lib/services.ts` and reused by
Zod validation and the contact form:

- Websites
- Applications
- Automations
- Custom Solutions

Localized display labels come from `dict.services.items` in each locale. Values
stay stable in English so existing enquiries and projects remain valid when the
interface language changes.

## Audiences

### Public visitor

- Reads the localized homepage in English, Hindi, or Marathi.
- Reviews services, positioning, process, and the work section.
- Uses WhatsApp, email, phone, or the enquiry form to start a conversation.
- Sees explicitly labeled placeholders in the work area until real,
  permissioned case studies exist.

### Customer

- Registers or signs in with Supabase Auth.
- Views their portal overview, profile, and assigned projects.
- Opens an individual project to see its status and updates.
- Cannot read other customers' records or change their own role.

### Admin

- Signs in and lands on the admin overview.
- Reviews customer accounts and enquiries.
- Creates, updates, and deletes projects; updates enquiry status.
- Role changes are protected in the database and require an existing admin.

## Core flows

1. **Discover.** A visitor selects a locale and scans the homepage sections.
2. **Contact.** The visitor submits the validated enquiry form or uses a direct
   contact channel. The server validates again with Zod before persistence.
3. **Authenticate.** Login, registration, forgot-password, and reset-password
   flows use Supabase Auth with allowlisted feedback codes.
4. **Route by role.** Login sends admins to `/[locale]/admin` and customers to
   `/[locale]/dashboard`. The header profile link uses the same role model.
5. **Operate.** Customers read only their own records. Admins manage the
   shared pipeline through server actions protected by RLS and route checks.

## Content principles

- Describe capabilities, process, and contact routes — not unverified results.
- Keep the work section honest: prototype and internal items are labeled as
  such, and client placeholders wait for a real, approved engagement.
- Keep auth, validation, feedback, and submit states localized in all three
  locales.
- Prefer clear, restrained copy over exaggerated claims.

## Roles and data boundaries

The application has exactly two roles: `customer` and `admin`. There is no
`staff` role in the current source or migration.

| Resource | Customer | Admin |
| --- | --- | --- |
| Own profile | Read and update non-role fields | Read/update all profiles |
| Own projects and updates | Read | Full CRUD |
| Enquiries | Submit publicly; read own | Full CRUD |
| Role assignment | Forbidden | Allowed through protected server paths |

The database migration, not UI hiding, is the primary authorization boundary.
The service-role key is not used by ordinary browser or server application
flows; do not introduce it without a specific, reviewed server-only need.

## Localization

- Supported locales: `en`, `hi`, `mr`.
- Locale is encoded in the URL path and persisted by the language switcher.
- Dictionary shape parity is enforced by tests.
- Canonical URLs and hreflang alternates point to the localized homepages.
- Auth, dashboard, and admin pages are private and remain unindexed.

## Current limitations

- Live Supabase behavior depends on real credentials and an applied migration.
- Email delivery depends on Supabase/auth SMTP configuration.
- Search indexing depends on deployment and external webmaster verification.
- The project does not deploy itself or create external accounts.
