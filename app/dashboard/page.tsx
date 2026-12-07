import type { Metadata } from "next"; import { PageIntro } from "@/components/ui/page-intro";
export const metadata: Metadata = { title: "Dashboard" };
export default function DashboardPage() { return <PageIntro eyebrow="Workspace" title="Your dashboard" description="Your site performance overview will live here. Data connections and dashboard modules will be introduced in a later phase."><div className="placeholder-card p-6 text-sm text-muted">Dashboard modules are coming soon.</div></PageIntro>; }
