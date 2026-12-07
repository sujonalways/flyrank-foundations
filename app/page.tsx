import Link from "next/link";

export default function HomePage() {
  return <main className="page-shell flex flex-1 items-center py-16 sm:py-24"><section className="max-w-3xl"><p className="eyebrow">Foundations</p><h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">Build a healthier, more visible web presence.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">FlyRank brings the essential signals for your site into one focused workspace. This foundation gives the product room to grow.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link className="button button-primary" href="/signup">Get started</Link><Link className="button button-secondary" href="/health-check">Run a health check</Link></div></section></main>;
}
