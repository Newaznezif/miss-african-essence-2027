import { describe, expect, it } from "vitest";
import { demoFieldsSchema, validateStep } from "../../src/features/demo/validation";
const sample = {
  name: "Sample Person",
  region: "Demo region",
  email: "sample@example.invalid",
  bio: "A fictional cultural storyteller.",
  response: "Sample response",
  document: "Sample portfolio.pdf",
};
describe("demo application validation", () => {
  it("accepts a complete fictional application", () =>
    expect(demoFieldsSchema.safeParse(sample).success).toBe(true));
  it("reports contact errors at the contact step", () => {
    expect(validateStep({ ...sample, email: "invalid" }, 1)).toBeTruthy();
    expect(validateStep({ ...sample, email: "invalid" }, 0)).toBeUndefined();
  });
  it("requires a sample document", () =>
    expect(validateStep({ ...sample, document: "" }, 4)).toBeTruthy());
});
