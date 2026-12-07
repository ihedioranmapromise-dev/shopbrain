export type IndustryId = "fabrics" | "electronics" | "supermarket";

export type StockLine = {
  id: string;
  name: string;
  sku: string;
  qty: number;
  unit: string;
  low: boolean;
  price: string;
  locked?: boolean;
};

export type Activity = {
  id: string;
  kind: "sale" | "stock_in" | "stock_out" | "lock" | "unlock" | "note";
  text: string;
  detail: string;
  time: string;
  amount?: string;
  staff?: string;
};

export const industries: { id: IndustryId; label: string; short: string }[] = [
  { id: "fabrics", label: "Fabrics & textiles", short: "Fabrics" },
  { id: "electronics", label: "Electronics", short: "Electronics" },
  { id: "supermarket", label: "Supermarket / retail", short: "Supermarket" },
];

export const stockByIndustry: Record<IndustryId, StockLine[]> = {
  fabrics: [
    { id: "f1", name: "Ankara mixed (premium)", sku: "ANK-PX", qty: 14, unit: "bolts", low: true, price: "₦18,500" },
    { id: "f2", name: "Guipure white", sku: "GIP-W", qty: 6, unit: "bales", low: true, price: "₦95,000" },
    { id: "f3", name: "Lace — champagne", sku: "LCE-CH", qty: 120, unit: "yards", low: false, price: "₦4,200" },
    { id: "f4", name: "Ankara X (fast mover)", sku: "ANK-X", qty: 1, unit: "bolts", low: true, price: "₦12,000" },
    { id: "f5", name: "Voile — sky", sku: "VOI-SK", qty: 45, unit: "yards", low: false, price: "₦2,800" },
  ],
  electronics: [
    { id: "e1", name: "Smart TV 43\"", sku: "TV-43", qty: 8, unit: "units", low: false, price: "₦185,000" },
    { id: "e2", name: "Inverter 2.5kVA", sku: "INV-25", qty: 4, unit: "units", low: true, price: "₦220,000" },
    { id: "e3", name: "Phone — mid range", sku: "PH-M", qty: 22, unit: "units", low: false, price: "₦95,000" },
    { id: "e4", name: "Smart TV 55\"", sku: "TV-55", qty: 1, unit: "units", low: true, price: "₦320,000" },
    { id: "e5", name: "Charger pack", sku: "CHG-1", qty: 60, unit: "pcs", low: false, price: "₦3,500" },
  ],
  supermarket: [
    { id: "s1", name: "Rice 50kg", sku: "RICE-50", qty: 18, unit: "bags", low: false, price: "₦48,000" },
    { id: "s2", name: "Cooking oil 5L", sku: "OIL-5", qty: 35, unit: "pcs", low: false, price: "₦9,500" },
    { id: "s3", name: "Detergent carton", sku: "DET-C", qty: 7, unit: "cartons", low: true, price: "₦22,000" },
    { id: "s4", name: "Noodles carton", sku: "NDL-C", qty: 2, unit: "cartons", low: true, price: "₦15,000" },
    { id: "s5", name: "Indomie family pack", sku: "IND-F", qty: 40, unit: "packs", low: false, price: "₦4,800" },
  ],
};

export const seedActivity: Activity[] = [
  {
    id: "a1",
    kind: "sale",
    text: "Sale logged on the desk",
    detail: "Lace 20 yards · cash · Emeka",
    time: "2 min ago",
    amount: "₦84,000",
    staff: "Emeka",
  },
  {
    id: "a2",
    kind: "stock_in",
    text: "Stock received",
    detail: "Supplier delivery waiting on the day books",
    time: "18 min ago",
    staff: "Blessing",
  },
  {
    id: "a3",
    kind: "sale",
    text: "Transfer sale",
    detail: "Ankara mixed · 2 bolts",
    time: "41 min ago",
    amount: "₦37,000",
    staff: "Ada",
  },
  {
    id: "a4",
    kind: "note",
    text: "Low stock watch",
    detail: "One line is almost finished — you can lock it from here",
    time: "1 hr ago",
  },
];

export const daySummarySeed = {
  salesCount: 12,
  moneyIn: "₦642,000",
  cash: "₦280,000",
  transfer: "₦362,000",
  stockMoves: 5,
  locksUsed: 0,
  openNotes: "Cross-check cash against transfer slips before you Approve the day.",
};
