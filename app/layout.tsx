import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = { title: { default: "FlyRank | Site intelligence", template: "%s | FlyRank" }, description: "A focused workspace for site health and search visibility." };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body><div className="app-frame"><SiteHeader />{children}</div></body></html>;
}
