import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const drinks = ["kawę", "herbatę", "gorącą czekoladę"];
const sizes = ["małą", "dużą"];
const places = ["Na miejscu, proszę.", "Na wynos, proszę."];

export function CafeLesson({ copy, href }) {
  const [order, changeOrder] = useState([0, 0, 0]);
  const [drink, size, place] = order;
  const translation = copy.order
    .replace("{size}", copy.sizes[size])
    .replace("{drink}", copy.drinks[drink]);
  return (
    <section className="cafe" id="cafe">
      <div className="wrap section cafe-layout">
        <div className="cafe-picture" data-side="left" data-reveal>
          <Image
            src="/wroclaw.png"
            alt="Wrocław"
            width={1536}
            height={1024}
            sizes="(min-width:1024px) 43vw, 90vw"
          />
          <div className="caption" lang="pl">
            Wrocław, Polska
          </div>
        </div>
        <div className="order" data-side="right" data-reveal="1">
          <div className="eyebrow text-accent">{copy.label}</div>
          <h2>{copy.title}</h2>
          <p>{copy.instruction}</p>
          <div className="menu-lines">
            {copy.choices.map((choices, row) => (
              <div
                role="group"
                aria-label={copy.labels[row]}
                className="order-line"
                key={copy.labels[row]}
              >
                <b>{copy.labels[row]}</b>
                <div>
                  {choices.map((choice, i) => (
                    <button
                      key={choice}
                      aria-pressed={order[row] === i}
                      onClick={() =>
                        changeOrder(
                          order.map((value, j) => (row === j ? i : value)),
                        )
                      }
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className="order-result" key={order.join("-")}>
              <blockquote lang="pl">
                Poproszę{" "}
                <em>
                  {sizes[size]} {drinks[drink]}
                </em>
                . {places[place]}
              </blockquote>
              <p>
                {translation} {copy.place[place]}
              </p>
            </div>
          </div>
          <Link className="secondary mt-6" href={href}>
            {copy.club}
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function GameDrawing({ mode }) {
  return (
    <svg
      aria-hidden="true"
      className="game-drawing"
      viewBox="0 0 124 92"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {mode === "trip" ? (
        <g>
          <path
            fill="#fff9ec"
            d="M12 32L43 20L74 31L103 20L113 69L81 82L48 71L17 83Z"
          />
          <path d="M43 20L48 71M74 31L81 82" stroke="#bba58b" />
          <path strokeDasharray="4 5" d="M27 62Q41 32 59 53T92 47" />
          <path d="M25 54L33 63M33 54L25 63" />
          <path
            d="M87 49C81 41 67 30 67 20C67 -3 106 -3 106 20Q106 31 87 49Z"
            fill="#ee4639"
          />
          <circle cx="86.5" cy="20" r="7" fill="#fffaf0" />
        </g>
      ) : mode === "words" ? (
        <g>
          <g transform="rotate(-12 40 45)">
            <rect x="14" y="15" width="55" height="63" rx="7" fill="#f9c56b" />
            <rect x="14" y="11" width="55" height="63" rx="7" fill="#fff6db" />
            <path d="M26 58L40 27L52 58M32 47H48" strokeWidth="4" />
          </g>
          <g transform="rotate(10 83 51)">
            <rect x="56" y="24" width="53" height="60" rx="7" fill="#c92d25" />
            <rect x="56" y="20" width="53" height="60" rx="7" fill="#fa5446" />
            <path
              stroke="#fffdf8"
              d="M69 60L82 31L95 60M75 50H90M95 60Q85 68 96 70"
              strokeWidth="4"
            />
          </g>
          <path d="M72 8L75 2M81 12L89 6" stroke="#df302c" />
        </g>
      ) : (
        <g transform="rotate(-7 61 48)">
          <rect x="23" y="17" width="78" height="65" rx="7" fill="#ffb9a0" />
          <rect x="19" y="14" width="78" height="64" rx="7" fill="#fffdf8" />
          <path d="M19 34V20Q19 14 26 14H90Q97 14 97 20V34Z" fill="#ee4639" />
          <path d="M35 7V20M79 7V20" strokeWidth="5" />
          <path d="M34 47h2m13 0h2m-17 15h2m13 0h2" strokeWidth="5" />
          <path
            d="M76 39L81 49L93 51L84 59L86 71L76 65L65 71L67 59L59 51L71 49Z"
            fill="#ffcc68"
          />
          <path stroke="#df302c" d="M102 28L111 22M105 38L116 37" />
        </g>
      )}
    </svg>
  );
}
export function PlayShelf({ t, href }) {
  return (
    <section className="wrap section play-shelf" id="play">
      <div data-reveal className="section-title">
        <h2>{t.game.title}</h2>
        <Link href={href} className="secondary">
          {t.game.games}
          <ArrowRight size={19} />
        </Link>
      </div>
      <p className="mt-3">{t.home.play}</p>
      <div className="play-options">
        {["trip", "words", "daily"].map((mode, i) => (
          <Link data-reveal={i} key={mode} href={href + "?mode=" + mode}>
            <div className="pass-body">
              <GameDrawing mode={mode} />
              <span className="pass-number" aria-hidden="true">
                № 0{i + 1}
              </span>
              <h3>{t.game[mode]}</h3>
              <p>{t.game[mode + "Info"]}</p>
            </div>
            <div className="pass-stub">
              <span>
                {t.game.play}
                <ArrowUpRight size={18} />
              </span>
              <i aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
