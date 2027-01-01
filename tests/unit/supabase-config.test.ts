import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import ts from "typescript";

describe("local Supabase configuration", () => {
  it("has a valid JSONC project configuration", () => {
    const source = readFileSync("supabase/config.jsonc", "utf8");
    const result = ts.parseConfigFileTextToJson("config.jsonc", source);
    expect(result.error).toBeUndefined();
    expect(result.config.project_id).toBe("miss-african-essence-2027");
  });
});
