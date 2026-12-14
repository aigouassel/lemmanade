import { describe, expect, it } from "vitest";
import type { Domain, Level } from "../../curriculum.ts";
import { chooseBankSlots } from "../entities/choose-bank-slots.ts";
import type { BankCandidate } from "../types.ts";

const candidate = (level: Level, domain: Domain): BankCandidate => ({ id: `${level}/${domain}`, level, domain });

describe("chooseBankSlots", () => {
  it("fills nothing from an empty bank", () => {
    expect(chooseBankSlots([]).size).toBe(0);
  });

  it("fills every level when the bank allows three different domains", () => {
    const picks = chooseBankSlots([candidate("L1-L2", "series"), candidate("L3", "groups"), candidate("M1", "topology")]);

    expect([...picks.values()].map((c) => c.id)).toEqual(["L1-L2/series", "L3/groups", "M1/topology"]);
  });

  it("never repeats a domain, and fills as many levels as it can", () => {
    // Greedy would take "series" for L1-L2 and leave L3 empty; the best choice fills both.
    const picks = chooseBankSlots(
      [candidate("L1-L2", "series"), candidate("L1-L2", "groups"), candidate("L3", "series")],
      () => 0,
    );

    expect(Object.fromEntries([...picks].map(([level, c]) => [level, c.domain]))).toEqual({
      "L1-L2": "groups",
      L3: "series",
    });
  });

  it("leaves a level empty when only a repeated domain could fill it", () => {
    const picks = chooseBankSlots([candidate("L1-L2", "series"), candidate("L3", "series")]);

    expect(picks.size).toBe(1);
  });

  it("chooses at random among the best assignments", () => {
    const bank = [candidate("L1-L2", "series"), candidate("L1-L2", "groups")];

    const first = chooseBankSlots(bank, () => 0).get("L1-L2")!.domain;
    const last = chooseBankSlots(bank, () => 0.99).get("L1-L2")!.domain;

    expect(first).not.toBe(last);
  });
});
