import { describe, expect, it } from "vitest";
import { resolveOAuthDestination } from "@/lib/oauth";

describe("resolveOAuthDestination", () => {
  it("preserves a validated destination that matches the profile role", () => {
    expect(
      resolveOAuthDestination("/en/dashboard/projects", "en", "customer")
    ).toBe("/en/dashboard/projects");
    expect(resolveOAuthDestination("/hi/admin", "hi", "admin")).toBe(
      "/hi/admin"
    );
  });

  it("routes an admin away from the customer portal", () => {
    expect(resolveOAuthDestination("/en/dashboard", "en", "admin")).toBe(
      "/en/admin"
    );
  });

  it("routes a customer away from the admin portal", () => {
    expect(resolveOAuthDestination("/mr/admin/customers", "mr", "customer")).toBe(
      "/mr/dashboard"
    );
  });

  it("rejects off-site, unprefixed and authentication redirects", () => {
    expect(resolveOAuthDestination("https://evil.example", "en", "admin")).toBe(
      "/en/admin"
    );
    expect(resolveOAuthDestination("//evil.example", "en", "customer")).toBe(
      "/en/dashboard"
    );
    expect(resolveOAuthDestination("/en/auth/login", "en", "admin")).toBe(
      "/en/admin"
    );
    expect(resolveOAuthDestination(undefined, "en", "customer")).toBe(
      "/en/dashboard"
    );
  });

  it("treats a missing profile as a customer", () => {
    expect(resolveOAuthDestination("/en/admin", "en", null)).toBe(
      "/en/dashboard"
    );
  });
});
