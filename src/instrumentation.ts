import { logFoundationEvent } from "./lib/logging/events";

export function register() {
  logFoundationEvent("application.start");
}
