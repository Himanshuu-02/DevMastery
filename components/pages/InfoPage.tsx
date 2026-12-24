import Link from "next/link";

interface InfoPageProps {
  eyebrow: string;
  title: string;
  description: string;
  highlights: readonly { title: string; description: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function InfoPage({
  eyebrow,
  title,
  description,
  highlights,
  ctaLabel = "Explore courses",
  ctaHref = "/catalog",
}: InfoPageProps) {
  return (
    <main className="min-h-[70vh] bg-gray-50">
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">{eyebrow}</p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-indigo-100">{description}</p>
          <Link href={ctaHref} className="mt-9 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-indigo-900 transition hover:bg-indigo-50">
            {ctaLabel}
          </Link>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-2 lg:grid-cols-3">
        {highlights.map((item, index) => (
          <article key={item.title} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">{String(index + 1).padStart(2, "0")}</span>
            <h2 className="text-xl font-bold text-gray-900">{item.title}</h2>
            <p className="mt-3 leading-7 text-gray-600">{item.description}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-indigo-50 p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ready to keep learning?</h2>
            <p className="mt-2 text-gray-600">Choose a course and take the next step in your developer journey.</p>
          </div>
          <Link href="/catalog" className="shrink-0 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700">Browse the catalog</Link>
        </div>
      </section>
    </main>
  );
}
