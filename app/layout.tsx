import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AccessLab | Accessible UI Playground",
    template: "%s | AccessLab",
  },
  description: "Build, Explore, and Test Accessible Components.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <div className="app-frame">
          <SiteHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
