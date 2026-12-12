import { UsageReport, type UsagePeriod } from "@lemmanade/shared";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiGet } from "../api.ts";
import { keys } from "../data/keys.ts";
import { queryState } from "../data/queryState.ts";

export type UsageReportState =
  | { kind: "loading" }
  | { kind: "ok"; report: UsageReport }
  | { kind: "error"; message: string };

/** The viewer's IANA time zone ("Europe/Paris"): periods are cut on their own calendar. */
const timeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

/** The usage report of a period. Switching period keeps the previous report on screen until the new one lands. */
export function useUsageReport(period: UsagePeriod): UsageReportState {
  const tz = timeZone();
  const query = useQuery({
    queryKey: keys.usage(period, tz),
    queryFn: async ({ signal }) => UsageReport.parse(await apiGet(`/usage?${new URLSearchParams({ period, tz })}`, signal)),
    placeholderData: keepPreviousData,
  });
  const state = queryState(query);
  if (state.kind === "ok") return { kind: "ok", report: state.data };
  if (state.kind === "missing") return { kind: "error", message: "Consommation introuvable." };
  return state;
}
