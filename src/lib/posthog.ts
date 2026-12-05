const POSTHOG_KEY = "phc_tTzJkzQesrkvDf8zhGEciMWJNd75FZePqkjzer57HZBx";
const POSTHOG_HOST = "https://us.i.posthog.com";
const APP_NAME = "cogni-student";

let started = false;

export function initPosthog() {
  if (started || typeof window === "undefined") return;
  started = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://us-assets.i.posthog.com/static/array.js";
  script.onload = () => {
    const posthog = (window as unknown as { posthog?: any }).posthog;
    posthog?.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      capture_pageview: "history_change",
      capture_pageleave: true,
      autocapture: false,
      disable_session_recording: true,
      person_profiles: "identified_only",
    });
    posthog?.register({ app: APP_NAME });
  };
  document.head.appendChild(script);
}
