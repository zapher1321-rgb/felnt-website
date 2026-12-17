// Where the actual Flight Recorder product (signup/login/dashboard) is
// hosted. This is a separate deployment from this marketing site - see
// README for the split. Falls back to the local dev port of the Next.js
// app so `npm run dev` here still links somewhere sensible before a real
// domain exists.
export const APP_URL = import.meta.env.VITE_APP_URL || "https://felnt-website-launch-ready.vercel.app";

// Where people can get SocialSync (a download page or release link). While
// this is empty the SocialSync page says it is coming soon instead of
// showing a button that goes nowhere.
export const SOCIALSYNC_URL = import.meta.env.VITE_SOCIALSYNC_URL || "";
