import { describe, expect, it } from "vitest";
import { publicPages } from "../../src/features/public-content/pages";
describe("public content", () => {
  it("labels all information pages", () => {
    for (const page of Object.values(publicPages)) {
      expect(page.title.length).toBeGreaterThan(0);
      expect(page.description.length).toBeGreaterThan(0);
    }
  });
});
