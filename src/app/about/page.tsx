import Link from "next/link";
import { Check, Link2, Shield, Signal, Store, WifiOff } from "lucide-react";
import { Logo } from "@/components/Logo";
import { everydayBenefits, onboardingSteps, walkthroughSteps } from "@/lib/demo-data";

export default function AboutPage() {
  return (
    <main className="px-4 pt-6 pb-4">
      <Logo size="md" />
      <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-mute">About</p>
      <h1 className="mt-1 text-xl font-semibold">Phone accounting for real shops</h1>
      <p className="mt-2 text-sm leading-relaxed text-[#c5cddc]">
        ShopBrain is a lite desk for <span className="text-white">sales, stock, and control</span>.
        Workers log. Customers can order from a shared link.{" "}
        <span className="text-white">Nothing is official until you Approve</span>.
        Works for fabrics, electronics, or general retail — one flow, different items.
      </p>

      <section className="card mt-5 p-4">
        <h2 className="text-sm font-semibold">Demo walkthrough (2–3 min)</h2>
        <ol className="mt-3 space-y-2">
          {walkthroughSteps.map((s) => (
            <li key={s.n} className="flex gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[11px] font-bold text-accent">
                {s.n}
              </span>
              <div>
                <p className="font-medium">{s.title}</p>
                <p className="text-xs text-mute">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="card mt-4 border-accent/30 p-4">
        <div className="flex items-center gap-2">
          <WifiOff size={16} className="text-accent" />
          <h2 className="text-sm font-semibold">Weak network · still records</h2>
        </div>
        <p className="mt-2 text-sm text-[#c5cddc]">
          Toggle offline on Home. Log sale or add stock — it saves on the phone, then lands in your
          Approval Queue when “online” again. You still Approve.
        </p>
        <Link href="/" className="btn btn-primary mt-3 w-full">
          Try offline on Home
        </Link>
      </section>

      <section className="card mt-4 p-4">
        <div className="flex items-center gap-2">
          <Link2 size={16} className="text-accent" />
          <h2 className="text-sm font-semibold">Customer storefront link</h2>
        </div>
        <p className="mt-2 text-sm text-[#c5cddc]">
          Catalog link (browse + order) or quick request. Orders are{" "}
          <span className="text-white">reserved</span> until you confirm — stock is not wiped early.
        </p>
        <Link href="/c" className="btn btn-ghost mt-3 w-full">
          Open storefront demo
        </Link>
      </section>

      <section className="card mt-4 p-4">
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-accent" />
          <h2 className="text-sm font-semibold">Approval Queue</h2>
        </div>
        <p className="mt-2 text-sm text-[#c5cddc]">
          Home shows Pending vs Approved. Sales, stock add, stock out, and customer orders all wait
          for you. Flags mark large drops and orders waiting too long.
        </p>
      </section>

      <section className="card mt-5 p-4">
        <h2 className="text-sm font-semibold">Everyday benefits</h2>
        <ul className="mt-3 space-y-2.5">
          {everydayBenefits.map((b) => (
            <li key={b} className="flex gap-2 text-sm text-[#d5dbe8]">
              <Check size={16} className="mt-0.5 shrink-0 text-good" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5">
        <h2 className="text-sm font-semibold">Owner setup (real app)</h2>
        <ol className="mt-3 space-y-2">
          {onboardingSteps.map((s) => (
            <li key={s.n} className="card flex gap-3 p-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
                {s.n}
              </span>
              <div>
                <p className="text-sm font-medium">{s.title}</p>
                <p className="text-xs text-mute">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="card mt-5 space-y-3 p-4">
        <div className="flex items-start gap-2">
          <Store size={16} className="mt-0.5 text-accent" />
          <div>
            <p className="text-sm font-medium">One shop or many</p>
            <p className="text-xs text-mute">Multi-store is a plus — single store is fully supported</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Signal size={16} className="mt-0.5 text-accent" />
          <div>
            <p className="text-sm font-medium">You are not stuck in the shop</p>
            <p className="text-xs text-mute">Approve from anywhere with PIN</p>
          </div>
        </div>
      </section>

      <Link href="/" className="btn btn-primary mt-5 w-full">
        Start at Approval Queue
      </Link>
      <Link href="/stock/add" className="btn btn-ghost mt-2 w-full">
        Try Add stock flow
      </Link>
    </main>
  );
}
