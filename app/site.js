"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  ArrowLeft,
  Plus,
  Menu,
  X,
  Copy,
  Check,
  Globe,
  ChevronDown,
} from "lucide-react";
import Practice from "./practice";
import useScrollMotion from "./scroll";
import Hero from "./hero";
import Teachers from "./teachers";
import Artwork from "./artwork";
import Social, { profile } from "./social";
import { languages, routes } from "./routes";

function Logo({ href }) {
  return (
    <Link className="logo" href={href}>
      <Image src="/logo.jpg" width={90} height={90} alt="Polish Harmony" />
    </Link>
  );
}
function Message({ t, initial, teacher = false }) {
  const [message, setMessage] = useState(initial);
  const [status, setStatus] = useState("copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <>
      <p>{t.guide}</p>
      {teacher && (
        <div className="flex gap-4 flex-wrap mt-4">
          {t.studio.subjects.map((subject, i) => (
            <button
              key={subject}
              className="text-sm font-bold text-accent underline underline-offset-4"
              onClick={() => {
                const prompt = t.studio.prompts[i];
                setMessage((current) =>
                  current.includes(prompt)
                    ? current
                    : [current.trim(), prompt].filter(Boolean).join(" "),
                );
                setStatus("copy");
              }}
            >
              {subject}
            </button>
          ))}
        </div>
      )}
      <div className="message">
        <label>
          {t.label}
          <textarea
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setStatus("copy");
            }}
          />
        </label>
        <button disabled={!message.trim()} onClick={copy} aria-live="polite">
          {status === "copied" ? <Check size={17} /> : <Copy size={17} />}
          {t[status]}
        </button>
      </div>
      <a
        className="button"
        href={profile}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.write}
        <ArrowUpRight size={19} />
      </a>
    </>
  );
}
function Cards({ t, urls, exclude }) {
  return (
    <div
      className={
        "courses grid gap-5 mt-9 " +
        (exclude ? "md:grid-cols-2" : "lg:grid-cols-3")
      }
    >
      {t.courses.map(
        (course, i) =>
          exclude !== 5 + i && (
            <Link
              key={i}
              href={urls[5 + i]}
              data-reveal={i}
              className={"course group tone" + (5 + i)}
            >
              <Artwork index={i} />
              <span className="circle">
                <ArrowUpRight />
              </span>
              <strong>{course.name}</strong>
              <span>{course.description}</span>
            </Link>
          ),
      )}
    </div>
  );
}

function Questions({ t }) {
  return (
    <div className="questions">
      {t.questions.map(([q, a], i) => (
        <details key={q} data-reveal={i}>
          <summary>
            {q}
            <Plus />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function Example({ t, index }) {
  const [shown, setShown] = useState(false);
  const examples = [
    "O której jest następny tramwaj?",
    "Czy możemy przełożyć spotkanie na jutro?",
    "Co lubisz robić w wolnym czasie?",
  ];
  return (
    <div className="example">
      <div className="eyebrow">{t.studio.example}</div>
      <blockquote lang="pl">{examples[index]}</blockquote>
      {shown && <p>{t.studio.translations[index]}</p>}
      <button
        className="secondary mt-4"
        aria-expanded={shown}
        onClick={() => setShown(!shown)}
      >
        {shown ? t.studio.hide : t.studio.show}
        <ChevronDown className={shown ? "rotate-180" : ""} size={17} />
      </button>
    </div>
  );
}
export default function Site({ page, lang, t }) {
  const [menu, setMenu] = useState(false);
  const [request, setRequest] = useState(null);
  const dialog = useRef(null);
  const main = useRef(null);
  useScrollMotion(main, page === 0);
  const urls = routes(lang);
  const course = t.courses[page - 5];
  const label = (id) => (id === 8 ? t.teachers : t.nav[id]);
  const city = (
    <Image
      className="city"
      src="/warsaw.png"
      width={1419}
      height={1108}
      alt={t.city}
      preload
      sizes="(max-width:820px) 96vw,50vw"
    />
  );
  function open(title, message, teacher = false) {
    setRequest({ title, message, teacher });
    dialog.current.showModal();
  }
  const browse = (
    <Link className="secondary" href={urls[1]}>
      {t.browse}
      <ArrowRight size={19} />
    </Link>
  );
  const contact = (
    <Link className="button" href={urls[4]}>
      {t.nav[4]}
      <ArrowUpRight size={19} />
    </Link>
  );
  return (
    <>
      <header id="top" className="relative z-10 border-b border-line">
        <div className="wrap bar">
          <Logo href={urls[0]} />
          <nav className={menu ? "open" : ""}>
            {[0, 1, 2, 8, 3].map((id) => (
              <Link
                href={urls[id]}
                key={id}
                aria-current={(course ? 1 : page) === id ? "page" : undefined}
                onClick={() => setMenu(false)}
              >
                {label(id)}
              </Link>
            ))}
          </nav>
          <div className="tools">
            <label className="lang">
              <Globe size={18} />
              {lang.toUpperCase()}
              <ChevronDown size={15} />
              <select
                aria-label={t.language}
                value={lang}
                onChange={(e) =>
                  window.location.assign(routes(e.target.value)[page])
                }
              >
                {Object.entries(languages).map(([code, name]) => (
                  <option key={code} value={code} lang={code}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            {contact}
            <button
              className="toggle"
              aria-label={t.menu}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main ref={main} className={page === 0 ? "landing" : undefined}>
        {page === 0 ? (
          <>
            <Hero t={t} urls={urls} open={open} />
            <div className="bg-accent text-white">
              <div className="wrap grid grid-cols-2 gap-y-5 py-6 md:grid-cols-4">
                {["Cześć!", "Dzień dobry!", "Dziękuję!", "Do zobaczenia!"].map(
                  (word, i) => (
                    <div
                      key={word}
                      data-reveal={i}
                      className="phrase relative text-center"
                    >
                      <b
                        lang="pl"
                        className="block text-lg tracking-tight sm:text-2xl"
                      >
                        {word}
                      </b>
                      <div className="text-xs sm:text-sm mt-0.5">
                        {t.landing.phrases[i]}
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
            <section id="courses" className="wrap section">
              <div data-reveal className="section-title">
                <h2>
                  {t.heading}
                  <Rays />
                </h2>
                <Link className="secondary" href={urls[1]}>
                  {t.browse}
                  <ArrowRight size={18} />
                </Link>
              </div>
              <Cards t={t} urls={urls} />
            </section>
            <Practice copy={t.practice} />
            <section className="wrap section team-block">
              <div data-reveal className="section-title mb-9">
                <h2>
                  <Link href={urls[8]}>{t.teachers}</Link>
                </h2>
                <Link href={urls[2]} className="secondary">
                  {t.nav[2]}
                  <ArrowRight size={18} />
                </Link>
              </div>
              <Teachers t={t} open={open} />
            </section>
          </>
        ) : (
          <section className={"wrap interior page" + page}>
            <div className="lead">
              {course ? (
                <Link className="back" href={urls[1]}>
                  <ArrowLeft size={19} />
                  {t.nav[1]}
                </Link>
              ) : (
                <Link className="back" href={urls[0]}>
                  <ArrowLeft size={18} />
                  {t.nav[0]}
                </Link>
              )}
              <h1>
                {course?.name || (page === 1 ? t.heading : label(page))}
                <Rays />
              </h1>
              {page === 1 && <p>{t.intro}</p>}
              {page === 2 && (
                <>
                  {t.about.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  <div className="actions">
                    <Link className="button" href={urls[8]}>
                      {t.teachers}
                      <ArrowRight size={20} />
                    </Link>
                    {browse}
                  </div>
                </>
              )}
              {page === 3 && (
                <>
                  <p>{t.contact}</p>
                  {contact}
                </>
              )}
              {page === 4 && (
                <>
                  <p>{t.contact}</p>
                  <Social group={t.group} expanded />
                </>
              )}
              {course && (
                <>
                  <p>{course.description}</p>
                  <button
                    className="button"
                    onClick={() =>
                      open(
                        course.name,
                        t.specific.replace("{course}", course.name),
                      )
                    }
                  >
                    {t.join}
                    <ArrowUpRight size={20} />
                  </button>
                </>
              )}
              {page === 8 && <p>{t.studio.intro}</p>}
            </div>
            {page === 1 && <Cards t={t} urls={urls} />}
            {page === 2 && city}
            {page === 3 && <Questions t={t} />}
            {page === 4 && (
              <div className="composer">
                <h2 className="text-2xl mb-4">{t.write}</h2>
                <Message t={t} initial={t.message} />
              </div>
            )}
            {page === 8 && <Teachers t={t} open={open} featured />}
            {course && (
              <article className={"topics tone" + page}>
                <Artwork index={page - 5} />
                <h2>{t.topics}</h2>
                <ul>
                  {course.topics.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Example t={t} index={page - 5} />
              </article>
            )}
          </section>
        )}
        {page === 2 && (
          <section className="wrap section border-t border-line">
            <h2>{t.teachers}</h2>
            <Teachers t={t} open={open} />
          </section>
        )}
        {(course || page === 8) && (
          <section className="wrap section border-t border-line">
            <h2>{course ? t.landing.other : t.heading}</h2>
            <Cards t={t} urls={urls} exclude={course ? page : undefined} />
          </section>
        )}
        {[0, 1, 4].includes(page) && (
          <section className="wrap section grid gap-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-24 border-t border-line">
            <div data-reveal>
              <h2>{t.nav[3]}</h2>
              {page === 0 && (
                <Link href={urls[4]} className="secondary mt-6 text-accent">
                  {t.nav[4]}
                  <ArrowUpRight size={18} />
                </Link>
              )}
            </div>
            <Questions t={t} />
          </section>
        )}
        {[0, 1, 2].includes(page) && (
          <section className="bg-accent text-white">
            <div
              data-reveal
              className="wrap flex flex-wrap items-center justify-between gap-6 py-10 sm:py-12"
            >
              <h2>{t.landing.start}</h2>
              <svg
                aria-hidden="true"
                viewBox="0 0 260 96"
                className="hidden xl:block w-60"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  strokeDasharray="6 8"
                  d="M2 54C65 112 146 29 89 25C46 22 96 130 188 49"
                />
                <path d="M168 32L251 6L214 77L198 48L168 32L251 6L198 48L193 66L206 61" />
              </svg>
              <button
                className="button light"
                onClick={() => open(t.join, t.message)}
              >
                {t.join}
                <ArrowUpRight size={21} />
              </button>
            </div>
          </section>
        )}
      </main>
      <footer className="border-t border-line bg-[#f5f2eb]">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.25fr_.95fr_1.1fr_auto] lg:py-16">
            <div className="col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 text-xl font-extrabold tracking-tight">
                <Logo href={urls[0]} />
                Polish Harmony
              </div>
              <p className="mt-3 text-sm">{t.title}</p>
            </div>
            <div className="footlinks">
              <h3>{t.menu}</h3>
              {[0, 2, 8, 3].map((id) => (
                <Link key={id} href={urls[id]}>
                  {label(id)}
                </Link>
              ))}
            </div>
            <div className="footlinks">
              <h3>
                <Link href={urls[1]}>{t.heading}</Link>
              </h3>
              {t.courses.map((c, i) => (
                <Link key={i} href={urls[i + 5]}>
                  {c.name}
                </Link>
              ))}
            </div>
            <div className="footlinks col-span-2 lg:col-span-1">
              <h3>
                <Link href={urls[4]}>{t.nav[4]} ↗</Link>
              </h3>
              <a target="_blank" rel="noopener noreferrer" href={profile}>
                @polish.harmony
              </a>
              <Social group={t.group} />
            </div>
          </div>
          <div className="flex flex-wrap gap-5 items-center justify-between border-t border-line py-6 text-sm">
            <small>© {new Date().getFullYear()} Polish Harmony</small>
            <div className="flex gap-4 max-sm:order-last max-sm:w-full">
              {Object.keys(languages).map((code) => (
                <Link
                  key={code}
                  href={routes(code)[page]}
                  hrefLang={code}
                  title={languages[code]}
                  className={
                    code === lang
                      ? "text-accent font-extrabold"
                      : "hover:text-accent"
                  }
                >
                  {code.toUpperCase()}
                </Link>
              ))}
            </div>
            <a href="#top" className="secondary">
              {t.landing.top}
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onClose={() => setRequest(null)}
      >
        <div className="panel">
          <button
            className="close"
            aria-label={t.close}
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          {request && (
            <>
              <h2 id="title">{request.title}</h2>
              <Message
                t={t}
                initial={request.message}
                teacher={request.teacher}
              />
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
function Rays() {
  return (
    <svg className="rays" viewBox="0 0 45 45" aria-hidden="true">
      <path
        d="M4 22L10 3M14 27L33 9M20 37L41 33"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
