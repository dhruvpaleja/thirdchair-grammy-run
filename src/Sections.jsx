import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Arrow, easeOut } from "./motion.jsx";
import { Countdown } from "./Hero.jsx";
import { CATS, POSTS, PLAN, LOGOS, WRITERS } from "./data.js";

const Mark = ({ className = "" }) => (
  <svg viewBox="0 0 22 22" className={className} fill="currentColor" aria-hidden>
    <rect x="2" y="3" width="2.2" height="16" /><rect x="6.5" y="3" width="2.2" height="16" />
    <rect x="13.3" y="3" width="2.2" height="16" /><rect x="17.8" y="3" width="2.2" height="16" />
    <rect x="2" y="3" width="6.7" height="2" /><rect x="13.3" y="17" width="6.7" height="2" />
  </svg>
);

export function Wordmark({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mark className="h-5 w-5" /><span className="text-[20px] leading-none"><span className="it">Third</span> Chair</span>
    </span>
  );
}

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-ink px-4 py-2 text-center text-[12px] text-ice/80">
      <span className="sm:hidden">Job sample by Dhruv Paleja · not Third Chair's site</span>
      <span className="hidden sm:inline">A job sample by Dhruv Paleja for Third Chair's Founding Marketer role. Not Third Chair's site, not affiliated. Forms here do not send anything.</span>
    </div>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-8 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 text-ice sm:px-8">
        <a href="#top" aria-label="Top"><Wordmark /></a>
        <nav className="hidden items-center gap-7 text-[14px] font-semibold md:flex">
          <a href="#today">Today</a><a href="#scoreboard">Scoreboard</a><a href="#linkedin">LinkedIn</a><a href="#plan">Plan</a>
        </nav>
        <a href="#about" className="rounded-full bg-ice/95 px-4 py-2 text-[13px] font-semibold text-teal">About me</a>
      </div>
    </header>
  );
}

export function Marquee() {
  const songs = CATS[0].list.map((s) => s[0]).concat(CATS[3].list.map((s) => s[0]));
  const row = (k) => (
    <div key={k} className="flex shrink-0 items-center gap-12 pr-12">
      {LOGOS.map((n, i) => (
        <span key={n} className="flex items-center gap-12">
          <img src={`./img/logo-${n}.png`} alt="" className="h-7 w-auto max-w-[150px] object-contain opacity-70 grayscale" loading="lazy" />
          <span className="mono whitespace-nowrap text-[12px] text-teal2">{songs[i % songs.length]}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee overflow-hidden border-b border-line bg-white py-6" aria-label="Some of Third Chair's customers, and this year's nominees">
      <div className="track flex w-max">{row(1)}{row(2)}</div>
    </div>
  );
}

function H2({ kicker, children }) {
  return (
    <Reveal>
      <p className="mono text-[13px] text-teal2">{kicker}</p>
      <h2 className="kin mt-3 max-w-4xl text-[clamp(2.1rem,5.2vw,4.2rem)] leading-[1] text-deep">{children}</h2>
    </Reveal>
  );
}

export function Today() {
  return (
    <section id="today" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <H2 kicker="What I found">The people reading about the <span className="it">Grammys</span> never reach your Grammy report.</H2>
      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-ink2">
          <p>Three new posts went up last week, all asking who wrote this year's nominees. People search for that in Grammy season.</p>
          <ul className="space-y-2 border-l-2 border-teal pl-4 text-[15px]">
            {POSTS.map((p) => <li key={p.title}><span className="mono text-teal2">{p.date}</span> · {p.title}</li>)}
          </ul>
          <p>Each one ends with “Next steps”: search Metadata, or book an audit. None of them points to <em>If social media voted at the Grammys</em>, the report built for exactly this reader.</p>
          <p>And on the report page itself, the preview reads “Nominee A, Nominee B”. A music fan sees no names, so there's nothing to be curious about.</p>
        </Reveal>
        <div className="space-y-6">
          <Reveal delay={0.1}>
            <figure className="sheet overflow-hidden rounded-2xl">
              <img src="./img/today-blog.png" alt="The end of the Song of the Year post: Next steps links to Metadata and a free audit only" className="w-full" />
              <figcaption className="border-t border-line px-4 py-3 text-[13px] text-mute">End of the Song of the Year post, 4 Dec. No link to the scoreboard.</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.2}>
            <figure className="sheet overflow-hidden rounded-2xl">
              <img src="./img/today-teaser.png" alt="The scoreboard preview with blurred bars labelled Nominee A and Nominee B" className="w-full" />
              <figcaption className="border-t border-line px-4 py-3 text-[13px] text-mute">The scoreboard preview today: blurred bars, no names.</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Scoreboard() {
  const [cat, setCat] = useState(1);
  const [open, setOpen] = useState(0);
  const [pick, setPick] = useState({});
  const [sent, setSent] = useState(false);
  const c = CATS[cat];
  const mine = pick[c.key];
  return (
    <section id="scoreboard" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <H2 kicker="Fix 1 · the scoreboard preview">Real names in, scores still locked. Then ask for a <span className="it">guess</span>.</H2>
        <Reveal className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink2">
          People love to guess before they see the answer. So the preview shows all eight real nominees, keeps your numbers hidden, and asks who they think social picked. The form becomes “see if I was right”.
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-3xl bg-deep text-ice">
            <div className="flex gap-1 overflow-x-auto border-b border-ice/15 p-2" role="tablist">
              {CATS.map((k, i) => (
                <button key={k.key} role="tab" aria-selected={cat === i} onClick={() => { setCat(i); setOpen(0); setSent(false); }}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-semibold transition ${cat === i ? "bg-ice text-teal" : "text-ice/70 hover:text-ice"}`}>
                  <span className="sm:hidden">{k.short}</span><span className="hidden sm:inline">{k.name}</span>
                </button>
              ))}
            </div>
            <div className="grid lg:grid-cols-[1.25fr_1fr]">
              <div className="p-5 sm:p-8">
                <p className="text-[15px] text-ice/70">{c.note}</p>
                <ol className="mt-6 space-y-2">
                  {c.list.map((s, i) => {
                    const on = open === i, picked = mine === i;
                    return (
                      <li key={s[0]}>
                        <button onClick={() => setOpen(i)} aria-expanded={on}
                          className={`group w-full rounded-xl px-3 py-3 text-left transition ${on ? "bg-ice/10" : "hover:bg-ice/5"}`}>
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="min-w-0">
                              <span className="font-semibold">{s[0]}</span>
                              {s[1] && <span className="text-ice/60"> · {s[1]}</span>}
                            </span>
                            {picked && <span className="mono shrink-0 text-[11px] text-amber">your pick</span>}
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-ice/10"><div className="locked h-full w-full rounded-full" /></div>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="border-t border-ice/15 bg-[#030e1155] p-5 sm:p-8 lg:border-l lg:border-t-0">
                <AnimatePresence mode="wait">
                  <motion.div key={c.key + open} initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: easeOut }}>
                    <p className="mono text-[12px] text-ice/60">{c.name}</p>
                    <p className="kin mt-2 text-[30px] leading-[1.05]">{c.list[open][0]}</p>
                    {c.list[open][1] && <p className="mt-1 text-ice/70">{c.list[open][1]}</p>}
                    {c.list[open][2] && (
                      <p className="mt-5 text-[15px] leading-relaxed text-ice/85"><span className="it text-amber">Written by</span> {c.list[open][2]}</p>
                    )}
                    <div className="mt-6 rounded-xl border border-ice/15 p-4 text-[14px] text-ice/75">
                      How often social used it in 2026: <span className="mono text-ice">in the report</span>
                    </div>
                    <button onClick={() => { setPick({ ...pick, [c.key]: open }); setSent(false); }}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber px-5 py-3 text-[15px] font-semibold text-ink">
                      {mine === open ? "This is my pick" : "I think social picked this"} <Arrow className="h-4 w-4" />
                    </button>
                  </motion.div>
                </AnimatePresence>
                {mine !== undefined && (
                  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 border-t border-ice/15 pt-6">
                    <p className="text-[15px]">See if social agrees with you on <span className="it">{c.list[mine][0]}</span>.</p>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <input type="email" required placeholder="Work email" aria-label="Work email"
                        className="min-w-0 flex-1 rounded-full bg-ice px-4 py-3 text-[15px] text-ink outline-none" />
                      <button className="rounded-full bg-teal px-5 py-3 text-[15px] font-semibold">Show me</button>
                    </div>
                    {sent && <p className="mt-3 text-[13px] text-amber">Sample only: nothing was sent. On your site this opens the full scoreboard.</p>}
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ReportCard() {
  return (
    <a href="#scoreboard" className="group mt-6 flex flex-col overflow-hidden rounded-2xl bg-deep text-ice sm:flex-row">
      <img src="./img/glow.png" alt="" className="h-28 w-full object-cover sm:h-auto sm:w-44" />
      <div className="p-5">
        <p className="mono text-[11px] text-ice/60">Free report · from our data</p>
        <p className="mt-1 text-[20px] font-semibold leading-tight">If social media voted at the 2027 <span className="it">Grammys</span></p>
        <p className="mt-2 text-[14px] text-ice/75">One of these eight songs got used most on social this year. Guess which, then check.</p>
        <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-amber">Make your pick <Arrow className="h-4 w-4 transition group-hover:translate-x-1" /></span>
      </div>
    </a>
  );
}

export function BlogFix() {
  return (
    <section id="blog" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <H2 kicker="Fix 2 · the three Grammy posts">One card under “Next steps”. Every Grammy reader sees the report.</H2>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="sheet rounded-3xl p-6 sm:p-10">
            <p className="text-[13px] text-mute">usethirdchair.com/blog/2027-grammy-song-of-the-year…</p>
            <p className="mt-6 text-[30px] leading-tight text-ink">Next steps</p>
            <p className="mt-3 text-[16px] leading-relaxed text-ink2">
              Search any song or songwriter for free on <span className="text-link">Third Chair Metadata</span> to see its writers, publishers, ISWC and any unclaimed share.
            </p>
            <ReportCard />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4 text-[16px] leading-relaxed text-ink2">
          <p>Your site runs on Framer, so this is one reference field on the blog collection, “Related report”, and one card component. Set it once on each Grammy post.</p>
          <p>The same card works for every report you ship next. A post about production music points to the libraries report, a post about politics points to <em>The Music of Politics</em>.</p>
          <p>Tag the card link so you can see how many report sign-ups came from the blog, next to the homepage banner.</p>
        </Reveal>
      </div>
    </section>
  );
}

const SLIDES = [
  (k) => (<div className="flex h-full flex-col justify-between bg-deep p-[7%] text-ice" key={k}>
    <img src="./img/glow.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
    <span className="relative"><Wordmark className="scale-90" /></span>
    <p className="kin relative text-[clamp(1.7rem,6vw,2.6rem)] leading-[1]">If social media voted at the <span className="it">Grammys</span>, who would win?</p>
    <p className="mono relative text-[12px] text-ice/70">Swipe →</p></div>),
  (k) => (<div className="flex h-full flex-col justify-center bg-ice p-[8%] text-deep" key={k}>
    <p className="mono text-[12px] text-teal2">Song of the Year</p>
    <p className="kin mt-3 text-[clamp(1.6rem,5.4vw,2.4rem)] leading-[1.02]">It goes to the people who <span className="it">wrote</span> the song. Not the singer.</p></div>),
  (k) => (<div className="flex h-full flex-col justify-center bg-white p-[8%] text-deep" key={k}>
    <p className="kin text-[clamp(2.4rem,9vw,4rem)] leading-none">{WRITERS} writers</p>
    <p className="mt-2 text-[15px] text-mute">behind this year's eight nominees</p>
    <ul className="mt-5 space-y-1 text-[13px] leading-snug text-ink2">{CATS[1].list.slice(0, 4).map((s) => <li key={s[0]}><b>{s[0]}</b> · {s[2].split(",").length} writers</li>)}<li className="text-mute">…and four more</li></ul></div>),
  (k) => (<div className="flex h-full flex-col justify-center bg-deep p-[8%] text-ice" key={k}>
    <p className="text-[16px] text-ice/80">We counted how often every nominee in the big four was used in 2026 posts on TikTok, Instagram, Facebook, YouTube, X and Meta ads.</p>
    <p className="kin mt-5 text-[clamp(1.6rem,5.4vw,2.4rem)] leading-[1.02]">Social already picked its <span className="it text-amber">winners</span>.</p></div>),
  (k) => (<div className="flex h-full flex-col justify-center bg-warm p-[8%] text-deep" key={k}>
    <p className="kin text-[clamp(1.6rem,5.4vw,2.4rem)] leading-[1.02]">Your guess for Record of the Year?</p>
    <p className="mt-4 text-[15px] text-ink2">Comment it below. We'll post social's pick next to the Academy's on Grammy night.</p></div>),
  (k) => (<div className="flex h-full flex-col justify-between bg-teal p-[8%] text-ice" key={k}>
    <Wordmark className="scale-90" />
    <p className="kin text-[clamp(1.6rem,5.4vw,2.4rem)] leading-[1.02]">Get the full scoreboard, free.</p>
    <p className="mono text-[12px] text-ice/80">usethirdchair.com · link in comments</p></div>),
];

const COPY = {
  company: [
    "Song of the Year is a songwriters' award.",
    `This year's eight nominees were written by ${WRITERS} people. Some you know, a lot you don't.`,
    "We also counted how often each nominee in the big four was used on social in 2026. Social already has its winners.",
    "Who do you think it picked for Record of the Year? Comment your guess. Full scoreboard in the comments.",
  ],
  founder: [
    "Every Grammy season someone asks me who “owns” a nominated song.",
    "Usually the answer is: more people than you think, with different publishers each.",
    "This year we went one step further and measured which nominees brands and creators actually used on social. A couple of results surprised our team. [Yoav: add the one that surprised you]",
    "Guess before you look. Link below.",
  ],
};

export function LinkedIn() {
  const [i, setI] = useState(0);
  const [voice, setVoice] = useState("company");
  const go = (d) => setI((n) => Math.min(SLIDES.length - 1, Math.max(0, n + d)));
  return (
    <section id="linkedin" className="bg-ice py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <H2 kicker="Fix 3 · LinkedIn">A carousel that sends people to the report, in your voice and Yoav's.</H2>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,420px)_1fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_#0e3f4f88]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={i} className="absolute inset-0" drag="x" dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); if (info.offset.x > 60) go(-1); }}
                  initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.45, ease: easeOut }}>
                  <div className="relative h-full">{SLIDES[i](i)}</div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mx-auto mt-4 flex max-w-[420px] items-center justify-between">
              <button onClick={() => go(-1)} disabled={i === 0} className="rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-teal disabled:opacity-40">Back</button>
              <div className="flex gap-1.5">{SLIDES.map((_, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-teal" : "w-2 bg-teal/30"}`} />)}</div>
              <button onClick={() => go(1)} disabled={i === SLIDES.length - 1} className="rounded-full bg-teal px-4 py-2 text-[14px] font-semibold text-ice disabled:opacity-40">Next</button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="inline-flex rounded-full bg-white p-1">
              {[["company", "Company page"], ["founder", "Yoav's post"]].map(([k, l]) => (
                <button key={k} onClick={() => setVoice(k)} className={`rounded-full px-4 py-2 text-[14px] font-semibold ${voice === k ? "bg-teal text-ice" : "text-teal"}`}>{l}</button>
              ))}
            </div>
            <div className="sheet mt-5 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-deep text-ice">{voice === "company" ? <Mark className="h-5 w-5" /> : <span className="text-[14px] font-semibold">YZ</span>}</span>
                <div><p className="text-[14px] font-semibold">{voice === "company" ? "Third Chair" : "Yoav Zimmerman"}</p><p className="text-[12px] text-mute">{voice === "company" ? "Company page" : "CEO, Third Chair"}</p></div>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={voice} initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
                  className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink2">
                  {COPY[voice].map((p) => <p key={p}>{p}</p>)}
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-mute">Every fact on the slides comes from grammy.com or your own posts. The slides never show a score, so the report stays the reason to click.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Plan() {
  return (
    <section id="plan" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <H2 kicker="The run to Grammy night">Eight steps, from this week to the morning after.</H2>
      <Reveal className="mt-4 text-[15px] text-mute">Show starts in <Countdown className="text-teal" /></Reveal>
      <ol className="mt-12 border-l border-teal/30">
        {PLAN.map((p, n) => (
          <Reveal key={p.what} delay={n * 0.04}>
            <li className="relative pb-9 pl-8 sm:pl-10">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-warm bg-teal" />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="kin text-[22px] text-deep">{p.when}</span>
                <span className="mono text-[12px] text-teal2">{p.who}</span>
              </div>
              <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-ink2">{p.what}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Handoff() {
  const items = [
    ["Scoreboard preview", "Category tabs, eight real names, locked bars, a “pick” button, and the same four form fields you use today. Empty state: no pick yet, form hidden. After a pick: form opens with their pick in the line."],
    ["Report card", "One Framer component with an image, title, one line and a link. A “Related report” reference on the blog collection picks which report shows."],
    ["Tracking", "Tag each link with where it came from (blog card, banner, LinkedIn, press) so report sign-ups can be counted by source."],
    ["Carousel", "Six slides at 1080 × 1350, built from type and your gradient, so new ones take minutes. Post the link in the first comment."],
  ];
  return (
    <section id="handoff" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <H2 kicker="Ready to build">What your team gets, in plain terms.</H2>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {items.map(([t, d], n) => (
            <Reveal key={t} delay={n * 0.05}>
              <p className="it text-[26px] text-teal">{t}</p>
              <p className="mt-2 text-[16px] leading-relaxed text-ink2">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section id="about" className="relative overflow-hidden bg-deep text-ice">
      <img src="./img/glow.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="mono text-[13px] text-ice/70">About me</p>
          <h2 className="kin mt-3 max-w-4xl text-[clamp(2.1rem,5.6vw,4.6rem)] leading-[1]">I'm Dhruv. I'd like to run your <span className="it text-amber">next launch</span> too.</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-4 text-[17px] leading-relaxed text-ice/85">
          <p>I'm 20, in Mumbai. I've done SEO for 4 years, run paid ads, and built for the web for 5. At Soul Yatri I built the Jyotish app, now used by 5,000 astrologers.</p>
          <p>This page is how I'd work on day one: find where people already are, and walk them to the thing you built for them.</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
          <a href="mailto:chindhru@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-ice px-6 py-3 text-[15px] font-semibold text-teal">chindhru@gmail.com <Arrow className="h-4 w-4" /></a>
          <a href="https://www.ycombinator.com/companies/third-chair/jobs/IuqzyGJ-founding-marketer-content-brand" className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-[15px] font-semibold text-ice">The role</a>
        </Reveal>
        <p className="mt-16 text-[12px] text-ice/55">Sample by Dhruv Paleja, not made by or for Third Chair. Nominees: grammy.com (16 Nov 2026). Logos and art belong to their owners and are used here only to show the idea in your look.</p>
      </div>
    </section>
  );
}
