import { UsageReport, type UsagePeriod } from "@lemmanade/shared";
import { useEffect, useState } from "react";
import { apiGet } from "../api.ts";

export type UsageReportState =
  | { kind: "loading" }
  | { kind: "ok"; report: UsageReport }
  | { kind: "error"; message: string };

/** The viewer's IANA time zone ("Europe/Paris"): periods are cut on their own calendar. */
const timeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

export function useUsageReport(period: UsagePeriod): UsageReportState {
  const [state, setState] = useState<UsageReportState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => (s.kind === "ok" ? s : { kind: "loading" }));
    const query = new URLSearchParams({ period, tz: timeZone() });
    apiGet(`/usage?${query}`, controller.signal)
      .then((body) => setState({ kind: "ok", report: UsageReport.parse(body) }))
      .catch((e: unknown) => {
        if (controller.signal.aborted) return;
        setState({ kind: "error", message: e instanceof Error ? e.message : String(e) });
      });
    return () => controller.abort();
  }, [period]);

  return state;
}
