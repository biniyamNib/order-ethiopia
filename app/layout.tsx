import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Order Ethiopia",
    template: "%s | Order Ethiopia",
  },
  description: "Order Ethiopia online shopping and deliver platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full overflow-x-hidden", "antialiased", outfit.variable)}
    >
      <body className="min-h-full overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
