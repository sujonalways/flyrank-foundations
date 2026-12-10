import type { Metadata } from "next"; import Link from "next/link"; import { PageIntro } from "@/components/ui/page-intro";
export const metadata: Metadata = { title: "Log in" };
export default function LoginPage() { return <PageIntro eyebrow="Welcome back" title="Log in to AccessLab" description="Authentication will be connected in a later phase. This route is ready for the login experience."><div className="placeholder-card p-6"><p className="text-sm text-muted">New to AccessLab?</p><Link className="button button-secondary mt-4" href="/signup">Create an account</Link></div></PageIntro>; }
