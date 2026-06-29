import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaundryLink | Book. Track. Clean. Delivered.",
  description:
    "LaundryLink is coming soon — a trusted platform for booking verified laundry and dry-cleaning services with pickup, delivery, order tracking, and secure payments.",
  openGraph: {
    title: "LaundryLink | Laundry made effortless",
    description:
      "Join the LaundryLink waitlist and be among the first to experience smarter laundry booking, tracking, and delivery.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
