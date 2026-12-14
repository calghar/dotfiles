// ~/.finicky.ts -> ~/dotfiles/finicky/finicky.ts (gitignored)
//
// Copy this file to finicky.ts and customize it. This file is tracked in git
// as an example; your real finicky.ts is ignored.
// Find your browser profile folder names at brave://version, line Profile Path.
// Finicky reloads finicky.ts on save, but edits to lib.ts only take effect
// after finicky.ts is saved again (only the entry file is watched).
import { brave, onDomains, isGoogle } from "./lib.ts";

// Example browser profiles.
const work = { name: brave, profile: "Profile 1" };
const personal = { name: brave, profile: "Profile 2" };
const google = { name: "Google Chrome", profile: "Profile 1" };

export default {
  // Every link that no rule matches opens here.
  defaultBrowser: "Safari",
  options: {
    // Finicky writes each link to a log file. Change to false after testing.
    logRequests: true,
  },
  handlers: [
    // Work sites
    {
      match: onDomains(["example.com"]),
      browser: work,
    },
    // Personal sites
    {
      match: onDomains(["example.org"]),
      browser: personal,
    },
    // Google, including accounts, docs, and the .google sites.
    {
      match: isGoogle,
      browser: google,
    },
  ],
};
