import Link from "next/link";

const features = [
  {
    title: "Modal Dialog",
    description: "Focus management and keyboard accessibility.",
  },
  {
    title: "Tabs",
    description: "Arrow key navigation and ARIA patterns.",
  },
  {
    title: "Disclosure",
    description: "Accessible expandable content.",
  },
];

export default function HomePage() {
  return (
    <main className="page-shell flex flex-1 flex-col py-12 sm:py-20">
      <section className="max-w-4xl">
        <p className="eyebrow">AccessLab</p>
        <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
          Accessible UI Playground
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-6xl">
          Build Better, More Accessible React Components.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          Explore interactive React components, understand keyboard navigation,
          and learn how accessibility works through practical examples.
        </p>
        <Link
          className="button button-primary mt-8"
          href="/playground"
        >
          Explore Playground
        </Link>
      </section>

      <section className="mt-14" aria-labelledby="home-features-heading">
        <h2
          id="home-features-heading"
          className="text-2xl font-semibold tracking-tight text-ink"
        >
          Explore the examples
        </h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="placeholder-card h-full p-6"
            >
              <h3 className="text-lg font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8"
        aria-labelledby="about-accesslab-heading"
      >
        <h2
          id="about-accesslab-heading"
          className="text-xl font-semibold text-ink"
        >
          About AccessLab
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted sm:text-base">
          AccessLab is a learning playground for exploring accessible UI
          components built with React and TypeScript.
        </p>
      </section>
    </main>
  );
}
