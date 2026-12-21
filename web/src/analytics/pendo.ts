// Pendo Track Events. The Pendo agent attaches the visitor and account to every event,
// so the properties here only describe the event itself.

type TrackPropertyValue = string | number | boolean;

interface PendoAgent {
  track: (eventName: string, properties?: Record<string, TrackPropertyValue>) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event. Does nothing if the Pendo agent isn't loaded, and never throws. */
export function trackEvent(eventName: string, properties: Record<string, TrackPropertyValue> = {}): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch (e) {
    console.warn(`Pendo track event "${eventName}" failed`, e);
  }
}

/** The number of days a trip covers, counting both the start and end dates. */
export function tripLengthInDays(startDate: string, endDate: string): number {
  const days = (Date.parse(endDate) - Date.parse(startDate)) / 86_400_000 + 1;
  return Number.isFinite(days) ? Math.round(days) : 0;
}
