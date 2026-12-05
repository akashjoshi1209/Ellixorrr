# Ellixorrr Portfolio Content Inventory

**Status:** No approved public portfolio items are currently available.  
**Last reviewed:** 2026-11-25  
**Source of truth:** This file plus the localized `work` entries in `src/i18n/locales/{en,hi,mr}.ts` and `src/components/sections/Work.tsx`.

## 1. Principle

Ellixorrr does not publish client names, logos, testimonials, screenshots, metrics, certifications, registrations, or outcome claims without documented permission and verifiable evidence. The public homepage currently uses clearly labeled status tiles, not case studies or proof.

Current implementation evidence:

- `src/components/sections/Work.tsx:10-13` — component explicitly avoids fabricated projects, clients, and testimonials.
- `src/lib/structured-data.ts:1-10,56-62,111-116` — schema intentionally omits ratings, reviews, clients, and statistics.
- `PRODUCT.md:11-13` — product scope explicitly says no completed-project outcomes are asserted by the source.

## 2. Approved public items

| ID | Type | Client/owner | Permission evidence | Public artifact | Status |
| --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | No approved items |

An empty table is intentional. Do not fill it from memory, inference, or unverified screenshots.

## 3. Publication categories

| Category | Allowed when | Must not imply |
| --- | --- | --- |
| Client work | Written client permission exists and the engagement is complete. | A partnership, ongoing retainer, or result not agreed in writing. |
| Personal project | Ellixorrr owns the work and can show it without third-party data. | That it was paid client work. |
| Demo | A working, linked demonstration exists and is clearly labeled as a prototype. | That it was delivered to a client. |

## 4. Required fields for each future entry

1. `id` — stable slug, lowercase and URL-safe.
2. `category` — `client`, `personal`, or `demo`.
3. `title` — factual, non-promotional name.
4. `summary` — the problem and scope in one or two sentences.
5. `contribution` — exactly what Ellixorrr built or changed.
6. `evidence` — a public URL, repository, screenshot set, or written approval reference.
7. `permission` — who approved publication and when, stored privately; never exposed in page copy unless approved.
8. `technologies` — only stack elements actually used.
9. `localizedLabels` — en, hi, and mr titles/descriptions reviewed for accuracy.
10. `reviewedAt` — date of the last factual review.

## 5. Prohibited content

- Invented client names, logos, quotes, ratings, or reviews.
- Unverified metrics such as “saved X hours”, “increased revenue by Y%”, or “served Z customers”.
- Screenshots containing customer data, private URLs, tokens, or internal identifiers.
- Calling a prototype, template, or internal experiment “client work”.
- Certifications, registrations, awards, or partnerships without a verifiable certificate or written permission.
- “As seen in”, press, or media claims without a public source.

## 6. Review checklist before publication

- [ ] Permission evidence exists and is stored outside the public repository.
- [ ] Every factual statement can be traced to the brief, the artifact, or the permission record.
- [ ] The category label is accurate and visible in all three locales.
- [ ] No private data, credentials, customer identifiers, or internal URLs are exposed.
- [ ] No metric or outcome is stated unless the source document supports it.
- [ ] The site’s next build, type check, lint, tests, and seven-viewport browser QA pass.

## 7. Update procedure

1. Add the item to the approved-items table above with its evidence reference.
2. Add localized copy to the `work` entries in all three dictionaries.
3. Extend `src/components/sections/Work.tsx` to render real entries while keeping unapproved slots visibly labeled as status placeholders.
4. Keep stable item IDs; never overwrite a published item with a different project.
5. Re-run the review checklist and record the new review date.

No live database, external account, or deployment change is part of this inventory.
