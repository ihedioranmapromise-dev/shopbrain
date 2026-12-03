import type { Metadata } from "next";
import { BottomNav } from "@/components/BottomNav";
import { DemoProvider } from "@/lib/DemoContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopBrain — phone accounting for your shops",
  description:
    "Approval queue, multi-industry stock, offline-safe logging, and shareable customer storefront links.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DemoProvider>
          <div className="app-shell pb-24">{children}</div>
          <BottomNav />
        </DemoProvider>
      </body>
    </html>
  );
}
