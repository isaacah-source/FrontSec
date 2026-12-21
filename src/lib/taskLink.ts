import type { Contact } from "../../shared/constants";

/** Where FSI Projects (the Task Tracker) lives unless config.json names another address. */
export const DEFAULT_TASK_TRACKER_URL = "https://isaacah-source.github.io/Task-Tracking-Application-/";

/**
 * The FSI Projects address that opens its new-task form filled in from a contact's follow-up.
 * FSI Projects asks which project the task belongs to and saves it only when the person
 * presses Save there, so nothing is written from this app.
 */
export function followUpTaskUrl(base: string, c: Contact, extra: { ownerEmail?: string | null; contactUrl: string; note?: string }): string {
  const url = new URL(base || DEFAULT_TASK_TRACKER_URL);
  const p = url.searchParams;
  const who = c.name || c.email || "contact";
  p.set("newTask", "followup");
  p.set("title", `Follow up with ${who}`);
  if (c.nextFollowUp) p.set("due", c.nextFollowUp);
  if (extra.ownerEmail) p.set("owner", extra.ownerEmail);
  p.set("contact", who);
  if (c.organization) p.set("org", c.organization);
  p.set("link", extra.contactUrl);
  if (extra.note) p.set("note", extra.note.slice(0, 600));
  return url.toString();
}
