/** localStorage key shared by the cookie banner and HubSpot bootstrap. */
export const COOKIE_CONSENT_STORAGE_KEY = "vamo-cookie-consent";

export type CookieConsentValue = "accepted" | "declined";

declare global {
  interface Window {
    _hsq?: Array<unknown[]>;
  }
}

function hsq(): NonNullable<Window["_hsq"]> {
  window._hsq = window._hsq || [];
  return window._hsq;
}

/** Block HubSpot analytics until/unless the visitor consents. */
export function disableHubSpotTracking() {
  hsq().push(["doNotTrack"]);
}

/** Re-enable HubSpot after consent and record the current page view. */
export function enableHubSpotTracking() {
  hsq().push(["doNotTrack", { track: true }]);
  hsq().push(["trackPageView"]);
}
