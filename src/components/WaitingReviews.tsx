import { useCallback, useEffect, useState } from "react";
import { errorText, formatDate, today, useStore } from "../lib/store";
import { findingsToSheets, markRun, readPastedAnswer } from "../lib/emailReview";
import type { WaitingReview } from "../lib/graph";
import type { SheetIn } from "../lib/importFile";

/** "Email review 2026-12-20 to 2026-12-21.json" → the two dates, when the name carries them. */
export function reviewDates(name: string): { from: string | null; to: string | null } {
  const d = name.match(/\d{4}-\d{2}-\d{2}/g) ?? [];
  return { from: d[0] ?? null, to: d[1] ?? d[0] ?? null };
}

/**
 * Daily email reviews that the scheduled Claude run left in the tracker folder's
 * "Email reviews" subfolder. Opening one fills the review below; nothing is saved until Save,
 * and after Save the file moves to "Email reviews/Done".
 */
export function WaitingReviews({ disabled, onFindings }: {
  disabled: boolean;
  onFindings: (sheets: SheetIn[], label: string, onSaved: () => void) => void;
}) {
  const { inbox, contacts, me, toast } = useStore();
  const [list, setList] = useState<WaitingReview[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    if (!inbox) return;
    inbox.waitingReviews().then(setList, (e) => setError(errorText(e)));
  }, [inbox]);
  useEffect(load, [load]);

  if (!inbox || (!list?.length && !error)) return null;

  const open = async (r: WaitingReview) => {
    setBusy(r.id);
    setError("");
    try {
      const findings = readPastedAnswer(await inbox.readReview(r.id));
      const { from, to } = reviewDates(r.name);
      const end = to ?? today();
      onFindings(findingsToSheets(findings, contacts, end, me.name), `Daily email review${from ? `, ${formatDate(from)} to ${formatDate(end)}` : ""}`, () => {
        markRun(me.email, end);
        inbox.finishReview(r.id).then(load, (e) => toast(`Saved, but the review file could not be moved to Done: ${errorText(e)}`));
      });
    } catch (e) {
      setError(`${r.name}: ${errorText(e)}`);
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className="card">
      <h2>Daily email reviews waiting ({list?.length ?? 0})</h2>
      <p className="small muted">
        Claude reviewed your email on a schedule and left these for you to check. Open one to see its new contacts, updates and
        touchpoints below; nothing changes in the tracker until you press Save.
      </p>
      <ul className="plain">
        {list?.map((r) => (
          <li key={r.id} className="row">
            <span>{r.name.replace(/\.(json|txt)$/i, "")}</span>
            <button className="btn small" disabled={disabled || !!busy} onClick={() => open(r)}>{busy === r.id ? "Opening…" : "Review"}</button>
          </li>
        ))}
      </ul>
      {error && <p className="error">{error}</p>}
    </section>
  );
}
