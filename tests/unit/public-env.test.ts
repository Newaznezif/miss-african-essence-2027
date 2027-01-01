import { describe, expect, it } from "vitest";
import { parsePublicEnv } from "../../src/lib/config/public-env";
describe("public environment", () => {
  it("accepts an app URL with optional integration settings absent", () => {
    expect(
      parsePublicEnv({ NEXT_PUBLIC_APP_URL: "http://localhost:3000" }).NEXT_PUBLIC_APP_URL,
    ).toBe("http://localhost:3000");
  });
  it("rejects malformed URLs", () => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_APP_URL: "invalid" })).toThrow(
      "Invalid public environment configuration",
    );
  });
  it("treats empty optional values as unset", () => {
    expect(
      parsePublicEnv({ NEXT_PUBLIC_APP_URL: "http://localhost:3000", NEXT_PUBLIC_SUPABASE_URL: "" })
        .NEXT_PUBLIC_SUPABASE_URL,
    ).toBeUndefined();
  });
});
