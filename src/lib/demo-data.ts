export type IndustryId = "fabrics" | "electronics" | "general";
export type StoreId = "shop-a" | "shop-b" | "warehouse";

export type PendingItem = {
  id: string;
  type: "sale" | "deposit" | "stock" | "customer" | "stock_add" | "stock_out";
  store: StoreId;
  staff: string;
  title: string;
  detail: string;
  amount?: string;
  payTag?: "cash" | "transfer" | "credit";
  voiceNote: boolean;
  voiceLabel: string;
  time: string;
  syncedFromOffline?: boolean;
  anomaly?: "large_drop" | "long_wait" | "repeat_discount" | null;
  anomalyNote?: string;
};

export type StockLine = {
  id: string;
  name: string;
  sku: string;
  store: StoreId;
  qty: string;
  unit: string;
  low: boolean;
  sellable: boolean;
  price?: string;
  category?: string;
};

export const industries: {
  id: IndustryId;
  label: string;
  short: string;
}[] = [
  { id: "fabrics", label: "Fabrics & Textiles", short: "Fabrics" },
  { id: "electronics", label: "Electronics & Gadgets", short: "Electronics" },
  { id: "general", label: "General Retail", short: "General" },
];

export const stores: { id: StoreId; name: string; city: string }[] = [
  { id: "shop-a", name: "Grace Fabrics — Ariaria", city: "Aba" },
  { id: "shop-b", name: "Electronics Shop — Main", city: "Onitsha" },
  { id: "warehouse", name: "Warehouse", city: "Aba" },
];

export const stockByIndustry: Record<IndustryId, StockLine[]> = {
  fabrics: [
    { id: "f1", name: "Ankara mixed (premium)", sku: "ANK-PX", store: "shop-a", qty: "14", unit: "bolts", low: true, sellable: true, price: "₦18,500 / bolt", category: "Ankara" },
    { id: "f2", name: "Guipure white", sku: "GIP-W", store: "warehouse", qty: "6", unit: "bales", low: true, sellable: true, price: "₦95,000 / bale", category: "Lace" },
    { id: "f3", name: "Lace — champagne", sku: "LCE-CH", store: "shop-b", qty: "120", unit: "yards", low: false, sellable: true, price: "₦4,200 / yard", category: "Lace" },
    { id: "f4", name: "Atiku plain navy", sku: "ATK-NV", store: "warehouse", qty: "28", unit: "bolts", low: false, sellable: false, price: "₦22,000 / bolt", category: "Atiku" },
    { id: "f5", name: "Ankara X (fast mover)", sku: "ANK-X", store: "shop-a", qty: "3", unit: "bolts", low: true, sellable: true, price: "₦12,000 / bolt", category: "Ankara" },
    { id: "f6", name: "Voile — sky", sku: "VOI-SK", store: "shop-b", qty: "45", unit: "yards", low: false, sellable: true, price: "₦2,800 / yard", category: "Voile" },
  ],
  electronics: [
    { id: "e1", name: "Smart TV 43\"", sku: "TV-43", store: "shop-b", qty: "8", unit: "units", low: false, sellable: true, price: "₦185,000", category: "TV" },
    { id: "e2", name: "Inverter 2.5kVA", sku: "INV-25", store: "warehouse", qty: "4", unit: "units", low: true, sellable: true, price: "₦220,000", category: "Power" },
    { id: "e3", name: "Phone — mid range", sku: "PH-M", store: "shop-b", qty: "22", unit: "units", low: false, sellable: true, price: "₦95,000", category: "Phones" },
    { id: "e4", name: "Charger pack", sku: "CHG-1", store: "shop-a", qty: "60", unit: "pcs", low: false, sellable: true, price: "₦3,500", category: "Accessories" },
    { id: "e5", name: "Smart TV 55\"", sku: "TV-55", store: "shop-b", qty: "2", unit: "units", low: true, sellable: true, price: "₦320,000", category: "TV" },
    { id: "e6", name: "Extension lead", sku: "EXT-5", store: "warehouse", qty: "40", unit: "pcs", low: false, sellable: false, price: "₦4,200", category: "Accessories" },
  ],
  general: [
    { id: "g1", name: "Rice 50kg", sku: "RICE-50", store: "shop-a", qty: "18", unit: "bags", low: false, sellable: true, price: "₦48,000", category: "Food" },
    { id: "g2", name: "Cooking oil 5L", sku: "OIL-5", store: "shop-b", qty: "35", unit: "pcs", low: false, sellable: true, price: "₦9,500", category: "Food" },
    { id: "g3", name: "Detergent carton", sku: "DET-C", store: "warehouse", qty: "7", unit: "cartons", low: true, sellable: true, price: "₦22,000", category: "Home" },
    { id: "g4", name: "Noodles carton", sku: "NDL-C", store: "shop-a", qty: "12", unit: "cartons", low: false, sellable: true, price: "₦15,000", category: "Food" },
  ],
};

/** default export used before industry switch hydrates */
export const stock = stockByIndustry.fabrics;

export const pending: PendingItem[] = [
  {
    id: "p0",
    type: "customer",
    store: "shop-a",
    staff: "Buyer · Chinedu",
    title: "Customer order — storefront link",
    detail: "Ankara mixed · 8 bolts · reserved until you confirm",
    amount: "₦148,000",
    payTag: "transfer",
    voiceNote: false,
    voiceLabel: "",
    time: "just now",
    anomaly: null,
  },
  {
    id: "p4",
    type: "sale",
    store: "shop-b",
    staff: "Emeka",
    title: "Sale · synced after offline",
    detail: "Lace 20 yards · saved on phone with no signal, then synced",
    amount: "₦84,000",
    payTag: "cash",
    voiceNote: true,
    voiceLabel: "Emeka · 0:06 — No network, saved first",
    time: "synced 2 min ago",
    syncedFromOffline: true,
    anomaly: null,
  },
  {
    id: "p5",
    type: "stock_add",
    store: "warehouse",
    staff: "Blessing",
    title: "Add stock · Guipure white",
    detail: "+8 bales received · waiting your OK before books update",
    voiceNote: true,
    voiceLabel: "Blessing · 0:09 — Supplier delivered 8 bales",
    time: "18 min ago",
    anomaly: null,
  },
  {
    id: "p1",
    type: "deposit",
    store: "shop-a",
    staff: "Ada",
    title: "Deposit — Chinedu Okeke",
    detail: "Ankara mixed · 12 bolts · balance after deposit",
    amount: "₦50,000",
    payTag: "transfer",
    voiceNote: true,
    voiceLabel: "Ada · 0:12 — Transfer in, balance 30k",
    time: "12 min ago",
    anomaly: null,
  },
  {
    id: "p2",
    type: "sale",
    store: "shop-b",
    staff: "Emeka",
    title: "Sale recorded",
    detail: "Lace — 40 yards · goods out when you Approve",
    amount: "₦180,000",
    payTag: "cash",
    voiceNote: true,
    voiceLabel: "Emeka · 0:08 — Full cash",
    time: "34 min ago",
    anomaly: null,
  },
  {
    id: "p3",
    type: "stock_out",
    store: "warehouse",
    staff: "Blessing",
    title: "Stock out · large deduction",
    detail: "Guipure white · 8 bales → Shop A",
    voiceNote: true,
    voiceLabel: "Blessing · 0:09 — Loading for Shop A",
    time: "1 hr ago",
    anomaly: "large_drop",
    anomalyNote: "Large stock drop — check before Approve",
  },
  {
    id: "p6",
    type: "customer",
    store: "shop-b",
    staff: "Buyer · Ngozi",
    title: "Order waiting too long",
    detail: "Smart TV 43\" · reserved 2 days · still pending",
    amount: "₦185,000",
    payTag: "transfer",
    voiceNote: false,
    voiceLabel: "",
    time: "2 days ago",
    anomaly: "long_wait",
    anomalyNote: "Order open > 24h — risk of double-sell",
  },
];

export const approvedToday = {
  moneyIn: "₦420,000",
  salesCount: 5,
  stockMoves: 2,
};

export const dayBrief = {
  moneyIn: "₦420,000",
  depositsPending: 2,
  salesAccepted: 5,
  lowStock: ["Ankara X (Shop A)", "Guipure white (Warehouse)", "Ankara mixed (Shop A)"],
  storesOpen: 2,
};

export const everydayBenefits = [
  "Works for fabrics, electronics, or general retail — same flow, different stock labels",
  "Approval Queue first — nothing counts until you Approve",
  "Pending vs Approved totals so you see the gap instantly",
  "Workers log sales & stock on the phone; you stay in control",
  "Add stock, reduce stock, sales, deposits — all pass through you",
  "Weak network OK — save offline, sync, then Approve",
  "Share a customer storefront link — orders reserve stock until you confirm",
  "Catalog link or quick-request link for fast buyers",
  "Flags for large stock drops and orders waiting too long",
  "One or many shops — multi-store is optional, not required",
  "Voice on actions — hear what staff said",
  "Owner PIN on Approve — staff cannot clear the books alone",
];

export const walkthroughSteps = [
  { n: 1, title: "Pick industry", body: "Fabrics, Electronics, or General — sample items change; the flow stays the same." },
  { n: 2, title: "Home = Approval Queue", body: "See everything waiting: sales, stock add/out, customer orders." },
  { n: 3, title: "Worker adds stock", body: "Stock → Add stock → propose qty → goes to Pending." },
  { n: 4, title: "Worker logs a sale", body: "Record sale → Pending. Official money only after Approve." },
  { n: 5, title: "You Approve or Reject", body: "Open the item → Approve (counts) or Reject (does not)." },
  { n: 6, title: "Try offline", body: "Toggle weak network → log still works → badge “Saved offline” → sync into queue." },
  { n: 7, title: "Customer link", body: "Open storefront → browse → place order → Reserved until you confirm." },
  { n: 8, title: "Watch flags", body: "Large drops and old orders are marked so risk is obvious." },
];

export const onboardingSteps = [
  { n: 1, title: "Your email", body: "Create owner account." },
  { n: 2, title: "Business + industry", body: "Name and whether you sell fabrics, electronics, or general goods." },
  { n: 3, title: "First store", body: "Add one shop; more later if you need." },
  { n: 4, title: "Opening stock", body: "Add lines from your phone — name, qty, unit. Mark sellable for the customer link." },
  { n: 5, title: "Invite staff", body: "They log sales and stock; they cannot Approve." },
  { n: 6, title: "Owner PIN", body: "Required on Approve." },
  { n: 7, title: "Share storefront link", body: "Optional — customers order without long WhatsApp threads." },
  { n: 8, title: "Live", body: "Home is your Approval Queue from anywhere." },
];
