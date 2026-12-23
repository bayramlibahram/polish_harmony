"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Plus,
  Menu,
  X,
  Copy,
  Check,
  Globe,
  Search,
  ChevronDown,
} from "lucide-react";
import BackTop from "./back-top";
import { WordRibbon, SceneLesson } from "./scene-lessons";
import Games from "./games";
import CoursePicker from "./course-picker";
import Practice from "./practice";
import useScrollMotion from "./scroll";
import { CafeLesson, PlayShelf } from "./home-sections";
import Hero from "./hero";
import Teachers from "./teachers";
import { Stamp, Postcard, Skyline } from "./postcard";
import Social, { profile } from "./social";
import { languages, routes } from "./routes";

import Logo from "./logo";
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
              <Stamp index={i} />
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

function Questions({ t, lang, contact }) {
  const [query, setQuery] = useState("");
  const normalize = (value) =>
    value
      .toLocaleLowerCase(lang)
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replaceAll("ı", "i");
  const items = contact ? [...t.questions, ...t.lessonGuide.faq] : t.questions;
  const results = items.filter((pair) =>
    normalize(pair.join(" ")).includes(normalize(query.trim())),
  );

  return (
    <div className="questions">
      {contact && (
        <div className="faq-search">
          <Search size={19} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.faq.search}
            aria-label={t.faq.search}
          />
          {query && (
            <button aria-label={t.faq.clear} onClick={() => setQuery("")}>
              <X size={19} />
            </button>
          )}
        </div>
      )}
      {results.length === 0 && (
        <div className="py-6">
          <p className="mb-5">{t.faq.empty}</p>
          {contact}
        </div>
      )}
      {results.map(([q, a], i) => (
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
  const replies = [
    "Za dziesięć minut.",
    "Jasne. Pasuje Ci dziesiąta?",
    "Lubię jeździć na rowerze. A Ty?",
  ];
  const examples = [
    "O której jest następny tramwaj?",
    "Czy możemy przełożyć spotkanie na jutro?",
    "Co lubisz robić w wolnym czasie?",
  ];
  return (
    <div className="example">
      <div className="eyebrow">{t.studio.example}</div>
      <blockquote lang="pl">— {examples[index]}</blockquote>
      {shown && <p>{t.studio.translations[index]}</p>}
      <blockquote lang="pl">— {replies[index]}</blockquote>
      {shown && <p>{t.lessonGuide.replies[index]}</p>}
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
  useScrollMotion(main);
  const urls = routes(lang);
  const course = t.courses[page - 5];
  const label = (id) =>
    id === 9 ? t.game.title : id === 8 ? t.teachers : t.nav[id];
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
            {[0, 1, 9, 2, 8, 3].map((id) => (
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
        {page === 9 ? (
          <Games t={t} />
        ) : page === 0 ? (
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
              <CoursePicker t={t} urls={urls} open={open}>
                <Cards t={t} urls={urls} />
              </CoursePicker>
            </section>
            <SceneLesson type="market" t={t} href={urls[5]} />
            <CafeLesson copy={t.home} href={urls[7]} />
            <SceneLesson type="station" t={t} href={urls[9] + "?mode=trip"} />
            <WordRibbon copy={t.scenes} />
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
            <PlayShelf t={t} href={urls[9]} />
            <Practice copy={t.practice} game={t.game} href={urls[9]} />
          </>
        ) : (
          <section className={"wrap interior page" + page}>
            <div className="lead" data-reveal>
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
                    {page === 7 ? t.picker.club : t.join}
                    <ArrowUpRight size={20} />
                  </button>
                  <Skyline index={page - 5} />
                </>
              )}
              {page === 8 && <p>{t.studio.intro}</p>}
            </div>
            {page === 1 && (
              <CoursePicker t={t} urls={urls} open={open}>
                <Cards t={t} urls={urls} />
              </CoursePicker>
            )}
            {page === 2 && <Postcard t={t} />}
            {page === 3 && <Questions t={t} lang={lang} contact={contact} />}
            {page === 4 && (
              <div className="composer" data-reveal="1">
                <Stamp index={2} />
                <h2 className="text-2xl mb-4">{t.write}</h2>
                <Message t={t} initial={t.message} teacher />
              </div>
            )}
            {page === 8 && <Teachers t={t} open={open} featured />}
            {course && (
              <article data-reveal="1" className={"topics tone" + page}>
                <Stamp index={page - 5} />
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
        {[1, 2, 8].includes(page) && (
          <section className="guide">
            <div className="wrap section grid items-center gap-9 lg:grid-cols-2 lg:gap-20">
              <Image
                data-reveal
                className="w-full mix-blend-multiply"
                src="/wroclaw.png"
                alt="Wrocław"
                width={1536}
                height={1024}
                sizes="(max-width:1024px) 90vw,43vw"
              />
              <div data-reveal="1">
                <div className="eyebrow text-accent">{t.lessonGuide.label}</div>
                <h2 className="mt-4 mb-5">
                  {t.lessonGuide.titles[page === 8 ? 1 : 0]}
                </h2>
                <p>{t.lessonGuide.notes[page === 8 ? 1 : 0]}</p>
                <div className="mt-7">{contact}</div>
              </div>
            </div>
          </section>
        )}
        {page === 2 && (
          <section className="wrap section border-t border-line">
            <h2 data-reveal>{t.teachers}</h2>
            <Teachers t={t} open={open} />
          </section>
        )}
        {(course || page === 8) && (
          <section className="wrap section border-t border-line">
            <h2>{course ? t.landing.other : t.heading}</h2>
            {course ? (
              <Cards t={t} urls={urls} exclude={page} />
            ) : (
              <CoursePicker t={t} urls={urls} open={open}>
                <Cards t={t} urls={urls} />
              </CoursePicker>
            )}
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
            <Questions t={t} lang={lang} />
          </section>
        )}
        {[0, 1, 2].includes(page) && (
          <section className="bg-accent text-white">
            <div
              data-reveal
              className="invitation wrap flex flex-wrap items-center justify-between gap-6 py-10 sm:py-12"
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
              {[0, 9, 2, 8, 3].map((id) => (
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
          </div>
        </div>
      </footer>
      <BackTop label={t.landing.top} />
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
