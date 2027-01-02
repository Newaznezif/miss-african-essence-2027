import { describe, expect, it } from "vitest";
import { filterApplications } from "../../src/features/demo/application-filter";
import { initialApplications } from "../../src/features/demo/data";
describe("application directory filters", () => {
  it("matches references without case or surrounding whitespace sensitivity", () => {
    expect(filterApplications(initialApplications, " demo-001 ", "All").map((a) => a.id)).toEqual([
      "DEMO-001",
    ]);
  });
  it("combines status and search and returns an empty result when unmatched", () => {
    expect(filterApplications(initialApplications, "DEMO-001", "Missing")).toEqual([]);
    expect(filterApplications(initialApplications, "", "All")).toHaveLength(
      initialApplications.length,
    );
  });
});
