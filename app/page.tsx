import { Header } from '@/components/header';
import { SourceChip } from '@/components/source-chip';
import { TopicPill } from '@/components/topic-pill';
import { mockedStoryClusters } from '@/lib/data/mock-story-clusters';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#eef4fb_45%,_#e8eff8_100%)]">
      <Header />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_30px_90px_rgba(15,23,42,0.08)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Phase 1 MVP</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Compare how outlets cover the same story without pretending bias disappears.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            This first phase focuses on the project scaffold, source metadata, Prisma schema, and a mocked homepage of clustered stories.
            It presents comparison as transparent context, not absolute truth.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <TopicPill label="World" />
            <TopicPill label="Politics" />
            <TopicPill label="Tech" />
            <TopicPill label="Business" />
          </div>
        </div>

        <div className="mt-8 grid gap-5">
          {mockedStoryClusters.map((story) => (
            <article key={story.id} className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">{story.topic}</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{story.title}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{story.neutralSummary}</p>
                </div>
                <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white">
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Sources</div>
                  <div className="text-2xl font-semibold">{story.sources.length}</div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {story.sources.map((source) => (
                  <SourceChip key={`${story.id}-${source.name}`} name={source.name} leaningLabel={source.leaningLabel} />
                ))}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <section className="rounded-2xl bg-slate-50 p-4">
                  <h3 className="text-sm font-semibold text-slate-950">Agreed facts</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                    {story.agreedFacts.map((fact) => (
                      <li key={fact}>• {fact}</li>
                    ))}
                  </ul>
                </section>
                <section className="rounded-2xl bg-amber-50 p-4">
                  <h3 className="text-sm font-semibold text-slate-950">Still uncertain</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                    {story.uncertainPoints.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
