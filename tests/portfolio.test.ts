import { describe, expect, it, vi } from "vitest";
import {
  filterApprovedItems,
  getPortfolioItemsDemo,
  type PortfolioItem,
} from "@/lib/portfolio";

const createMockItem = (overrides: Partial<PortfolioItem> = {}): PortfolioItem => ({
  id: "test-item",
  category: "client",
  title: "Test Project",
  summary: "Test summary",
  contribution: "Test contribution",
  evidence: [],
  permission: true,
  technologies: ["Test"],
  localizedLabels: {
    en: { title: "Test Project", summary: "Test summary", category: "Client Project" },
    hi: { title: "Test Project", summary: "Test summary", category: "Client Project" },
    mr: { title: "Test Project", summary: "Test summary", category: "Client Project" },
  },
  reviewedAt: "2026-12-10",
  ...overrides,
});

describe("portfolio filtering", () => {
  it("filters out items with permission=false", () => {
    const items = [
      createMockItem({ permission: true, id: "approved" }),
      createMockItem({ permission: false, id: "pending" }),
      createMockItem({ permission: false, id: "unapproved" }),
    ];
    const result = filterApprovedItems(items);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("approved");
  });

  it("filters out items with reviewedAt in the future", () => {
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() + 1);
    const items = [
      createMockItem({ permission: true, reviewedAt: "2020-01-01", id: "past" }),
      createMockItem({ permission: true, reviewedAt: futureDate.toISOString().split("T")[0], id: "future" }),
    ];
    const result = filterApprovedItems(items);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("past");
  });

  it("includes items with permission=true and reviewedAt in the past", () => {
    const items = [
      createMockItem({ permission: true, reviewedAt: "2020-01-01", id: "approved-old" }),
      createMockItem({ permission: true, reviewedAt: "2026-12-10", id: "approved-recent" }),
    ];
    const result = filterApprovedItems(items);
    expect(result).toHaveLength(2);
  });

  it("excludes items with permission=true but reviewedAt in the future", () => {
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() + 1);
    const items = [
      createMockItem({ permission: true, reviewedAt: futureDate.toISOString().split("T")[0], id: "future-approved" }),
    ];
    const result = filterApprovedItems(items);
    expect(result).toHaveLength(0);
  });

  it("returns empty array for empty input", () => {
    const result = filterApprovedItems([]);
    expect(result).toHaveLength(0);
  });
});

describe("getPortfolioItemsDemo", () => {
  it("returns only approved items (permission=true)", () => {
    const items = getPortfolioItemsDemo("en");
    // Only the demo-analytics item has permission=true
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe("demo-analytics");
    expect(items[0].permission).toBe(true);
  });

  it("excludes pending client projects (permission=false)", () => {
    const items = getPortfolioItemsDemo("en");
    const pendingIds = ["suvarna-creations", "nirmal-clinic", "joshi-couriers"];
    for (const id of pendingIds) {
      expect(items.find((item) => item.id === id)).toBeUndefined();
    }
  });

  it("returns items for all supported locales", () => {
    for (const locale of ["en", "hi", "mr"] as const) {
      const items = getPortfolioItemsDemo(locale);
      expect(items).toHaveLength(1);
      expect(items[0].id).toBe("demo-analytics");
    }
  });
});