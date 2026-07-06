import Link from "next/link";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Wordmark from "@/components/Wordmark";

const features = [
  {
    num: "01",
    title: "Local-first, actually",
    body: "Entries live in your browser's storage. There is no server to trust, no sync to break, no inbox to leak. Close the tab; it's still there.",
  },
  {
    num: "02",
    title: "Paged, not scrolled",
    body: "Entries are bound into pages of six, like a notebook. You flip, you don't doom-scroll. Endings are a feature.",
  },
  {
    num: "03",
    title: "Two skins, zero glare",
    body: "A near-black dark mode and a paper-calm light mode, one keystroke apart. Your choice is remembered.",
  },
  {
    num: "04",
    title: "Keyboard-first",
    body: "Type, hit ⌃↵, done. Writing a thought should cost less than losing it.",
  },
  {
    num: "05",
    title: "Weightless",
    body: "No account, no onboarding, no cookie banner. The whole app weighs less than one social-media tracking script.",
  },
  {
    num: "06",
    title: "Yours to take",
    body: "One click exports every entry as clean JSON. Leaving should always be this easy.",
  },
];

const steps = [
  {
    num: "01",
    title: "write",
    body: "Open the composer and put the thought down — a line, a paragraph, a bad idea worth keeping.",
  },
  {
    num: "02",
    title: "post",
    body: "⌃↵ stamps it with a number and a timestamp and files it on your first page.",
  },
  {
    num: "03",
    title: "flip",
    body: "Six entries to a page. Flip back through them like a record of who you were last Tuesday.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        {/* features */}
        <section id="features" className="mx-auto max-w-5xl px-5 py-24">
          <Reveal>
            <p className="mb-3 font-mono text-xs text-accent">// features</p>
            <h2 className="max-w-xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Everything a page needs. Nothing a platform wants.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.num} delay={(i % 3) * 0.08}>
                <article className="group h-full rounded-card border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong">
                  <span className="font-mono text-xs text-accent">{f.num}</span>
                  <h3 className="mb-2 mt-3 text-lg font-semibold text-ink">
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-dim">
                    {f.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* how it works */}
        <section id="how" className="border-y border-line bg-surface/40">
          <div className="mx-auto max-w-5xl px-5 py-24">
            <Reveal>
              <p className="mb-3 font-mono text-xs text-accent">
                // how it works
              </p>
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Three verbs. That's the manual.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 sm:grid-cols-3">
              {steps.map((s, i) => (
                <Reveal key={s.num} delay={i * 0.1}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-3xl font-medium text-accent/70">
                      {s.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                        {s.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* philosophy */}
        <section id="philosophy" className="mx-auto max-w-4xl px-5 py-28">
          <Reveal>
            <p className="mb-8 font-mono text-xs text-accent">// philosophy</p>
            <blockquote className="text-balance text-2xl font-medium leading-snug tracking-tight text-ink sm:text-4xl">
              Most platforms are built to keep you.{" "}
              <span className="text-ink-dim">
                pager is built to let you go — write the thought, close the
                tab, live your life. The page will hold it.
              </span>
            </blockquote>
            <p className="mt-8 font-mono text-xs text-ink-faint">
              — the entire product strategy
            </p>
          </Reveal>
        </section>

        {/* cta */}
        <section className="glow border-t border-line">
          <div className="mx-auto max-w-5xl px-5 py-28 text-center">
            <Reveal>
              <h2 className="text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                The page is blank.
                <br />
                <span className="text-accent">That's the point.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-ink-dim">
                No sign-up, no setup. You could have written the first entry in
                the time it took to read this sentence.
              </p>
              <Link
                href="/write"
                className="mt-9 inline-block rounded-full bg-accent px-8 py-3.5 font-semibold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_var(--accent-glow)] active:translate-y-0 active:scale-95"
              >
                open your pager →
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row">
          <Wordmark />
          <p className="font-mono text-xs text-ink-faint">
            stored locally · nothing leaves your device
          </p>
        </div>
      </footer>
    </>
  );
}
