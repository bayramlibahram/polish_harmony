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
  ChevronDown,
} from "lucide-react";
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
function Message({ t, initial }) {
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
function Brand() {
  return (
    <div className="eyebrow">
      <i />
      Polish Harmony
    </div>
  );
}
function Cards({ t, urls }) {
  return (
    <div className="courses">
      {t.courses.map((course, i) => (
        <Link key={i} href={urls[5 + i]} className="course">
          <Artwork index={i} />
          <span className="circle">
            <ArrowUpRight />
          </span>
          <strong>{course.name}</strong>
          <span>{course.description}</span>
        </Link>
      ))}
    </div>
  );
}

export default function Site({ page, lang, t }) {
  const [menu, setMenu] = useState(false);
  const [request, setRequest] = useState(null);
  const dialog = useRef(null);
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
  function open(title, message) {
    setRequest({ title, message });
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
      <header>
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
      <main>
        {page === 0 ? (
          <>
            <section className="wrap hero">
              <div className="intro">
                <Brand />
                <h1>
                  {t.hero[0]}
                  <br />
                  <span>
                    {t.hero[1]}
                    <svg viewBox="0 0 420 23" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M3 19Q145 -11 416 10Q422 11 415 13Q215 2 9 23Q0 23 3 19"
                      />
                    </svg>
                  </span>
                </h1>
                <p>{t.intro}</p>
                <div className="actions">
                  <button
                    className="button"
                    onClick={() => open(t.join, t.message)}
                  >
                    {t.join}
                    <ArrowUpRight size={21} />
                  </button>
                  {browse}
                </div>
              </div>
              {city}
            </section>
            <section className="wrap block">
              <h2>
                {t.heading}
                <Rays />
              </h2>
              <Cards t={t} urls={urls} />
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
                <Brand />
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
              {page === 3 && contact}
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
            </div>
            {page === 1 && <Cards t={t} urls={urls} />}
            {page === 2 && city}
            {page === 3 && (
              <div className="questions">
                {t.questions.map(([q, a]) => (
                  <details key={q}>
                    <summary>
                      {q}
                      <Plus />
                    </summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            )}
            {page === 4 && (
              <div className="composer">
                <Message t={t} initial={t.message} />
              </div>
            )}
            {page === 8 && (
              <div className="teachers">
                {["Afərin", "İlahə"].map((name) => (
                  <article key={name}>
                    <div className="initial">{name[0]}</div>
                    <h2>{name}</h2>
                    <p>{t.role}</p>
                    <button
                      className="secondary"
                      onClick={() =>
                        open(name, t.teacherMessage.replace("{name}", name))
                      }
                    >
                      {t.ask}
                      <ArrowUpRight size={19} />
                    </button>
                  </article>
                ))}
              </div>
            )}
            {course && (
              <article className={"topics tone" + page}>
                <Artwork index={page - 5} />
                <h2>{t.topics}</h2>
                <ul>
                  {course.topics.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            )}
          </section>
        )}
      </main>
      <footer>
        <div className="wrap bar">
          <Logo href={urls[0]} />
          <span>© Polish Harmony</span>
          <Social group={t.group} />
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
              <Message t={t} initial={request.message} />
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
