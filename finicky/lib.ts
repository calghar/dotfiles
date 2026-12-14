// Shared helpers for finicky.ts (the gitignored live config).

export const brave = "Brave Browser";

// True when the link host is one of the domains, or a subdomain of one.
export const onDomains = (domains: string[]) => (url: URL) => {
  const host = url.host.replace(/:\d+$/, "").toLowerCase();
  return domains.some((d) => host === d || host.endsWith("." + d));
};

export const isGoogle = (url: URL) => {
  const host = url.hostname.toLowerCase();
  if (host === "google" || host.endsWith(".google")) return true;
  if (host === "google.com" || host.endsWith(".google.com")) return true;
  if (host ===  "google.zoom.us" ) return true;
  return /(?:^|\.)google\.(?:[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(host);
};
