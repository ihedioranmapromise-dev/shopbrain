import type { Metadata } from "next";
import { DemoProvider } from "@/lib/DemoContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopBrain — owner phone + desk accounting",
  description:
    "Lite shop accounting: phone companion for the owner, laptop desk for sales and receipts. Fabrics, electronics, supermarket.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
