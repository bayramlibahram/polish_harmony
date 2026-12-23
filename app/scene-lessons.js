import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";

const scenes = {
  market: {
    image: "/poznan.png",
    city: "Poznań",
    lead: "Ile kosztuje kilo",
    words: ["jabłek", "gruszek", "truskawek"],
    end: "?",
  },
  station: {
    image: "/station.png",
    city: "Kraków",
    lead: "Poproszę bilet do",
    words: ["Warszawy", "Gdańska", "Wrocławia"],
    options: ["Warszawa", "Gdańsk", "Wrocław"],
    end: ".",
  },
};

export function SceneLesson({ type, t, href }) {
  const [index, select] = useState(0);
  const scene = scenes[type],
    copy = t.scenes[type];
  return (
    <section className="scene-lesson" id={type}>
      <div className="wrap section cafe-layout">
        <div className="scene-words" data-side="left" data-reveal>
          <div className="eyebrow text-accent">{copy.label}</div>
          <h2 className="mt-4 mb-3">{copy.title}</h2>
          <p>{copy.hint}</p>
          <div className="scene-choices" role="group" aria-label={copy.label}>
            {(scene.options || copy.options).map((word, i) => (
              <button
                key={word}
                aria-pressed={index === i}
                onClick={() => select(i)}
              >
                {word}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true" className="order-result">
            <blockquote lang="pl">
              {scene.lead} <em key={index}>{scene.words[index]}</em>
              {scene.end}
            </blockquote>
            <p key={index}>{copy.lines[index]}</p>
          </div>
          <Link href={href} className="secondary mt-7">
            {type === "market" ? t.courses[0].name : t.game.trip}
            <ArrowUpRight size={19} />
          </Link>
        </div>
        <div data-side="right" data-reveal="1" className="lesson-picture">
          <Image
            src={scene.image}
            alt={scene.city}
            width={1536}
            height={1024}
            sizes="(min-width:1024px) 43vw, 90vw"
          />
          <div className="caption" lang="pl">
            {scene.city}, Polska
          </div>
        </div>
      </div>
    </section>
  );
}

const words = [
  "Przepraszam",
  "Proszę",
  "Oczywiście",
  "Co słychać?",
  "Pa!",
  "Do jutra!",
];
export function WordRibbon({ copy }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="word-band" data-paused={paused}>
      <div className="band-viewport">
        <div className="band-track">
          {[0, 1].map((n) => (
            <div key={n} aria-hidden={n === 1} className="band-copy">
              {words.map((word, i) => (
                <div key={word}>
                  <b lang="pl">{word}</b>
                  <span>{copy.words[i]}</span>
                  <i aria-hidden="true">✳</i>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        aria-label={paused ? copy.resume : copy.pause}
        title={paused ? copy.resume : copy.pause}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
