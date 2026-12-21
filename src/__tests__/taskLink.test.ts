import { describe, expect, it } from "vitest";
import { followUpTaskUrl } from "../lib/taskLink";
import type { Contact } from "../../shared/constants";

describe("creating a task from a follow-up", () => {
  it("opens FSI Projects with the follow-up filled in", () => {
    const c = { id: 12, name: "Leah Siskind", email: "lsiskind@fdd.org", organization: "FDD", nextFollowUp: "2026-12-30" } as unknown as Contact;
    const url = new URL(followUpTaskUrl("", c, {
      ownerEmail: "iharris@frontsec.org", contactUrl: "https://isaacah-source.github.io/FrontSec/contacts/12", note: "Last contact Dec 1, 2026 (Email): agenda",
    }));
    expect(url.origin + url.pathname).toBe("https://isaacah-source.github.io/Task-Tracking-Application-/");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      newTask: "followup", title: "Follow up with Leah Siskind", due: "2026-12-30", owner: "iharris@frontsec.org",
      contact: "Leah Siskind", org: "FDD", link: "https://isaacah-source.github.io/FrontSec/contacts/12", note: "Last contact Dec 1, 2026 (Email): agenda",
    });
  });

  it("leaves out a due date when no follow-up is set", () => {
    const c = { id: 3, name: "", email: "a@b.org", organization: null, nextFollowUp: null } as unknown as Contact;
    const p = new URL(followUpTaskUrl("https://example.org/tasks/", c, { contactUrl: "https://x/contacts/3" })).searchParams;
    expect(p.get("due")).toBeNull();
    expect(p.get("title")).toBe("Follow up with a@b.org");
  });
});
