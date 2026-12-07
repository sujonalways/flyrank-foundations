import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { HealthCheckSkeleton } from "@/components/health-check/health-check-skeleton";
import { PageIntro } from "@/components/ui/page-intro";
import { fetchHealthCheckPost } from "@/lib/health-check";

export const metadata: Metadata = { title: "Health check" };

async function HealthCheckContent() {
  await connection();
  const result = await fetchHealthCheckPost();

  if (!result.ok) {
    return (
      <section
        className="placeholder-card border-red-200 bg-red-50 p-6 sm:p-8"
        role="alert"
        aria-live="polite"
      >
        <p className="text-xs font-bold tracking-widest text-red-700 uppercase">
          Health check failed
        </p>
        <p className="mt-2 text-sm leading-6 text-red-800 sm:text-base">
          {result.message}
        </p>
      </section>
    );
  }

  const { post } = result;

  return (
    <article
      className="placeholder-card p-6 sm:p-8"
      aria-labelledby="health-check-post-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow">API response</p>
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          Connected
        </span>
      </div>

      <dl className="mt-5 space-y-5 text-sm sm:text-base">
        <div>
          <dt className="font-semibold text-ink">Post ID</dt>
          <dd className="mt-1 font-mono text-muted">{post.id}</dd>
        </div>

        <div className="border-t border-border pt-4">
          <dt className="font-semibold text-ink">Title</dt>
          <dd id="health-check-post-title" className="mt-1 font-medium text-ink">
            {post.title}
          </dd>
        </div>

        <div className="border-t border-border pt-4">
          <dt className="font-semibold text-ink">Body</dt>
          <dd className="mt-1 whitespace-pre-line leading-7 text-muted">
            {post.body}
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default function HealthCheckPage() {
  return (
    <PageIntro
      eyebrow="Site health"
      title="Check your site’s foundation"
      description="This health check fetches live sample data from an external API to verify server-side connectivity."
    >
      <Suspense fallback={<HealthCheckSkeleton />}>
        <HealthCheckContent />
      </Suspense>
    </PageIntro>
  );
}
