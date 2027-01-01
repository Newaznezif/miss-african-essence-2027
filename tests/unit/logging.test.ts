import { afterEach, describe, expect, it, vi } from "vitest";
import { logFoundationEvent } from "../../src/lib/logging/events";

afterEach(() => vi.restoreAllMocks());

describe("foundation logging", () => {
  it("emits only the event and timestamp", () => {
    const output = vi.spyOn(console, "info").mockImplementation(() => {});
    logFoundationEvent("application.start");
    const record = JSON.parse(String(output.mock.calls[0][0]));
    expect(Object.keys(record).sort()).toEqual(["event", "timestamp"]);
    expect(record.event).toBe("application.start");
    expect(Number.isNaN(Date.parse(record.timestamp))).toBe(false);
  });
});
