import { HealthCheckSkeleton } from "@/components/health-check/health-check-skeleton";
import { PageIntro } from "@/components/ui/page-intro";

export default function HealthCheckLoading() {
  return (
    <PageIntro
      eyebrow="Site health"
      title="Check your site’s foundation"
      description="Loading the latest health-check data…"
    >
      <HealthCheckSkeleton />
    </PageIntro>
  );
}
