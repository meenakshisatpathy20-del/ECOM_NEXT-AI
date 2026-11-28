import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "EcomNext AI", template: "%s · EcomNext AI" },
  description: "AI agents that work your courier WhatsApp groups: chasing, proving and checking money, so every stuck shipment is driven to done.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
