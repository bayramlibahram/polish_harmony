import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";

const exercises = [
  {
    city: "Warszawa",
    start: "Poproszę jeden",
    end: " na tramwaj.",
    options: ["stolik", "bilet", "klucz"],
    answer: 1,
  },
  {
    city: "Kraków",
    start: "Poproszę kawę z",
    end: ".",
    options: ["mlekiem", "ryżem", "chlebem"],
    answer: 0,
  },
  {
    city: "Gdańsk",
    start: "Jak dojść na",
    end: "?",
    options: ["herbatę", "książkę", "plażę"],
    answer: 2,
  },
];

export default function Practice({ copy, game, href }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const { city, start, end, options, answer } = exercises[index];
  const solved = choice === answer;
  const last = index === exercises.length - 1;
  const [review, setReview] = useState(false);
  return (
    <section className="practice">
      <div className="wrap grid items-center gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <h2>{copy.title}</h2>
          <p className="max-w-sm mt-4">{copy.hint}</p>
          <div className="stops" aria-hidden="true">
            {exercises.map(({ city }, i) => (
              <span
                key={city}
                data-current={i === index}
                data-complete={i < index || (i === index && solved)}
              >
                {city}
              </span>
            ))}
          </div>
          <Link href={href} className="button mt-7">
            {game.title}
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="ticket" data-reveal="1">
          {review ? (
            <div className="recap">
              <div className="ticket-head">
                <span>{copy.review}</span>
                <span>03 / 03</span>
              </div>
              <div className="p-5 sm:px-9 sm:py-7">
                <ol>
                  {exercises.map(({ start, options, answer, end, city }, i) => (
                    <li
                      key={city}
                      className="border-b border-line py-3 first:pt-0"
                    >
                      <div lang="pl" className="font-bold sm:text-lg">
                        {start}{" "}
                        <span className="text-accent">{options[answer]}</span>
                        {end}
                      </div>
                      <p className="text-sm mt-1">{copy.lines[i]}</p>
                    </li>
                  ))}
                </ol>
                <button
                  className="secondary mt-5 min-h-10"
                  onClick={() => {
                    setIndex(0);
                    setChoice(null);
                    setReview(false);
                  }}
                >
                  {copy.restart}
                  <RotateCcw size={17} />
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="ticket-head">
                <span lang="pl">{city}</span>
                <span>0{index + 1} / 03</span>
              </div>
              <div className="p-5 sm:px-9 sm:py-7">
                <p lang="pl" className="prompt">
                  {start} <span>{solved ? options[answer] : "______"}</span>
                  {end}
                </p>
                <p className="text-sm sm:text-base mt-2">{copy.lines[index]}</p>
                <div className="options" lang="pl">
                  {options.map((word, i) => (
                    <button
                      key={word}
                      disabled={solved}
                      aria-pressed={choice === i}
                      onClick={() => setChoice(i)}
                    >
                      {word}
                      {choice === i &&
                        (solved ? <Check size={16} /> : <X size={16} />)}
                    </button>
                  ))}
                </div>
                <div className="min-h-10 flex flex-wrap gap-x-5 items-center justify-between mt-3">
                  <div role="status" className="font-bold text-sm">
                    {choice !== null && (solved ? copy.good : copy.retry)}
                  </div>
                  {solved && (
                    <button
                      className="secondary min-h-10"
                      onClick={() => {
                        if (last) {
                          setReview(true);
                          return;
                        }
                        setChoice(null);
                        setIndex(index + 1);
                      }}
                    >
                      {last ? copy.review : copy.next}
                      <ArrowRight size={17} />
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
