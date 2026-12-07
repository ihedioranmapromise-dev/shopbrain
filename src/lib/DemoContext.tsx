"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import {
  Activity,
  IndustryId,
  StockLine,
  daySummarySeed,
  industries,
  seedActivity,
  stockByIndustry,
} from "./demo-data";

type DemoCtx = {
  industry: IndustryId;
  setIndustry: (id: IndustryId) => void;
  industryLabel: string;
  stock: StockLine[];
  setStock: React.Dispatch<React.SetStateAction<StockLine[]>>;
  activity: Activity[];
  pushActivity: (a: Activity) => void;
  toggleLock: (id: string) => void;
  dayApproved: boolean;
  approveDay: () => void;
  reopenDay: () => void;
  daySummary: typeof daySummarySeed;
  salesToday: { id: string; item: string; amount: string; pay: string; staff: string; lockedBlock?: boolean }[];
  addSale: (itemId: string, pay: string) => { ok: boolean; reason?: string };
};

const Ctx = createContext<DemoCtx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [industry, setIndustryState] = useState<IndustryId>("fabrics");
  const [stockMap, setStockMap] = useState(stockByIndustry);
  const [activity, setActivity] = useState<Activity[]>(seedActivity);
  const [dayApproved, setDayApproved] = useState(false);
  const [salesToday, setSalesToday] = useState(
    [
      { id: "s1", item: "Lace — champagne", amount: "₦84,000", pay: "Cash", staff: "Emeka" },
      { id: "s2", item: "Ankara mixed", amount: "₦37,000", pay: "Transfer", staff: "Ada" },
    ] as DemoCtx["salesToday"]
  );

  const stock = stockMap[industry];
  const industryLabel = industries.find((i) => i.id === industry)?.label ?? industry;

  function setIndustry(id: IndustryId) {
    setIndustryState(id);
  }

  function setStock(updater: React.SetStateAction<StockLine[]>) {
    setStockMap((prev) => {
      const current = prev[industry];
      const next = typeof updater === "function" ? updater(current) : updater;
      return { ...prev, [industry]: next };
    });
  }

  function toggleLock(id: string) {
    setStock((rows) =>
      rows.map((r) => {
        if (r.id !== id) return r;
        const locked = !r.locked;
        setActivity((a) => [
          {
            id: `lock-${Date.now()}`,
            kind: locked ? "lock" : "unlock",
            text: locked ? `You locked ${r.name}` : `You unlocked ${r.name}`,
            detail: locked
              ? "Desk cannot sell this until you unlock"
              : "Desk can sell this again",
            time: "just now",
          },
          ...a,
        ]);
        return { ...r, locked };
      })
    );
  }

  function addSale(itemId: string, pay: string) {
    if (dayApproved) return { ok: false, reason: "Day already Approved — reopen to log more (demo)." };
    const item = stock.find((s) => s.id === itemId);
    if (!item) return { ok: false, reason: "Item not found" };
    if (item.locked) return { ok: false, reason: "Owner locked this item on the phone" };
    if (item.qty <= 0) return { ok: false, reason: "No stock left" };

    setStock((rows) =>
      rows.map((r) => (r.id === itemId ? { ...r, qty: Math.max(0, r.qty - 1), low: r.qty - 1 <= 2 } : r))
    );
    const sale = {
      id: `sale-${Date.now()}`,
      item: item.name,
      amount: item.price,
      pay,
      staff: "Desk",
    };
    setSalesToday((s) => [sale, ...s]);
    setActivity((a) => [
      {
        id: `act-${Date.now()}`,
        kind: "sale",
        text: "New sale on the desk",
        detail: `${item.name} · ${pay}`,
        time: "just now",
        amount: item.price,
        staff: "Desk",
      },
      ...a,
    ]);
    return { ok: true };
  }

  const value = useMemo<DemoCtx>(
    () => ({
      industry,
      setIndustry,
      industryLabel,
      stock,
      setStock,
      activity,
      pushActivity: (a) => setActivity((x) => [a, ...x]),
      toggleLock,
      dayApproved,
      approveDay: () => setDayApproved(true),
      reopenDay: () => setDayApproved(false),
      daySummary: {
        ...daySummarySeed,
        locksUsed: stock.filter((s) => s.locked).length,
        salesCount: salesToday.length + 10,
      },
      salesToday,
      addSale,
    }),
    [industry, industryLabel, stock, activity, dayApproved, salesToday]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDemo outside provider");
  return v;
}
