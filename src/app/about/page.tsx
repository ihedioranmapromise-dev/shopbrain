import Link from "next/link";
import { Check, Laptop, Lock, Smartphone } from "lucide-react";
import { Logo } from "@/components/Logo";

const benefits = [
  "Works for fabrics, electronics, supermarkets and other retail — same system, different stock at setup",
  "Phone is the owner companion: live picture, plain language, locks, day summary",
  "Laptop is the serious desk: sales, stock, receipts, print",
  "Owner can lock any item so the desk cannot sell it",
  "End of day: summary → cross-check → Approve the day",
  "Receipts after sales; print-ready on desk",
  "Not a marketing website — lite shop accounting",
  "Export / weekly backup to the owner email (real product)",
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-lg px-4 py-8">
      <Link href="/" className="text-xs text-mute">
        ← Hub
      </Link>
      <div className="mt-4">
        <Logo size="md" href="" />
      </div>
      <h1 className="mt-4 text-xl font-semibold">How ShopBrain works</h1>
      <p className="mt-2 text-sm leading-relaxed text-[#c5cddc]">
        ShopBrain is light accounting for real shops. The <strong className="text-white">phone</strong> is
        the brain for the owner. The <strong className="text-white">laptop</strong> is the desk for sales
        and printing. Same books. Clear control.
      </p>

      <section className="card mt-6 p-4">
        <div className="flex items-center gap-2 text-accent">
          <Smartphone size={18} />
          <h2 className="text-sm font-semibold text-white">Phone — owner companion</h2>
        </div>
        <ul className="mt-3 space-y-2 text-sm text-[#d5dbe8]">
          <li>Sees what is happening live</li>
          <li>Explains in simple language</li>
          <li>Locks items (e.g. last piece of stock)</li>
          <li>Day summary → Approve the day</li>
        </ul>
        <Link href="/phone" className="btn btn-primary mt-4 w-full">
          Open phone demo
        </Link>
      </section>

      <section className="card mt-4 p-4">
        <div className="flex items-center gap-2 text-accent">
          <Laptop size={18} />
          <h2 className="text-sm font-semibold text-white">Laptop — sales desk</h2>
        </div>
        <ul className="mt-3 space-y-2 text-sm text-[#d5dbe8]">
          <li>Serious, simple accounting layout</li>
          <li>Record sales, stock, receipts</li>
          <li>Print preview for shop printers</li>
          <li>Cannot sell what the owner locked</li>
        </ul>
        <Link href="/desk" className="btn btn-ghost mt-4 w-full">
          Open desk demo
        </Link>
      </section>

      <section className="card mt-4 border-accent/30 p-4">
        <div className="flex items-center gap-2">
          <Lock size={16} className="text-accent" />
          <h2 className="text-sm font-semibold">Control rule</h2>
        </div>
        <p className="mt-2 text-sm text-[#c5cddc]">
          Phone rules. Desk works. If the owner locks Ankara on the phone, the desk sale button will not
          go through.
        </p>
      </section>

      <section className="card mt-4 p-4">
        <h2 className="text-sm font-semibold">Benefits</h2>
        <ul className="mt-3 space-y-2">
          {benefits.map((b) => (
            <li key={b} className="flex gap-2 text-sm text-[#d5dbe8]">
              <Check size={16} className="mt-0.5 shrink-0 text-good" />
              {b}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-6 text-center text-xs text-mute">
        Demo only · real setup is per business after agreement
      </p>
      <Link href="/" className="btn btn-primary mt-4 w-full">
        Back to hub
      </Link>
    </main>
  );
}
