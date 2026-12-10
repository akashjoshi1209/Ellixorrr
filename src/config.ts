/**
 * Build-time constants. Next.js forbids `new Date()` during static
 * prerendering, so the copyright year is pinned here and bumped manually
 * (or replaced by a small client component when it starts to matter).
 *
 * For dynamic year in client components, use the `CopyrightYear` component.
 */
export const COPYRIGHT_YEAR = new Date().getFullYear();
