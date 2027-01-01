export type FoundationEvent = "application.start" | "configuration.unavailable";

export function logFoundationEvent(event: FoundationEvent) {
  console.info(JSON.stringify({ event, timestamp: new Date().toISOString() }));
}
