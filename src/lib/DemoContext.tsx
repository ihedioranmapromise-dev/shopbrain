"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import {
  IndustryId,
  PendingItem,
  StockLine,
  industries,
  pending as seedPending,
  stockByIndustry,
} from "./demo-data";

type DemoCtx = {
  industry: IndustryId;
  setIndustry: (id: IndustryId) => void;
  industryLabel: string;
  offline: boolean;
  setOffline: (v: boolean) => void;
  stock: StockLine[];
  queue: PendingItem[];
  setQueue: React.Dispatch<React.SetStateAction<PendingItem[]>>;
  approvedMoney: string;
  pendingCount: number;
  anomalyCount: number;
  pushPending: (item: PendingItem) => void;
  removePending: (id: string) => void;
};

const Ctx = createContext<DemoCtx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [industry, setIndustry] = useState<IndustryId>("fabrics");
  const [offline, setOffline] = useState(false);
  const [queue, setQueue] = useState<PendingItem[]>(seedPending);

  const stock = stockByIndustry[industry];
  const industryLabel = industries.find((i) => i.id === industry)?.label ?? industry;

  const value = useMemo<DemoCtx>(
    () => ({
      industry,
      setIndustry,
      industryLabel,
      offline,
      setOffline,
      stock,
      queue,
      setQueue,
      approvedMoney: "₦420,000",
      pendingCount: queue.length,
      anomalyCount: queue.filter((q) => q.anomaly).length,
      pushPending: (item) => setQueue((q) => [item, ...q]),
      removePending: (id) => setQueue((q) => q.filter((x) => x.id !== id)),
    }),
    [industry, industryLabel, offline, stock, queue]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDemo outside provider");
  return v;
}
