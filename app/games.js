import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Flame,
  Star,
  MapPin,
} from "lucide-react";
import { Stamp, Skyline } from "./postcard";
import {
  cities,
  vocabulary,
  conversations,
  sentences,
  dayNumber,
  dailyQuestions,
  rollDay,
  award,
  initial,
} from "./game-data";

const key = "polish-harmony:progress:1";
const modes = ["trip", "words", "daily"];
const sizes = { trip: 9, words: 15, daily: 5 };

function resumeStep(save, m) {
  return save[m] === sizes[m] && m !== "daily" ? 0 : save[m];
}
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (
      saved &&
      modes.every(
        (m) =>
          Number.isInteger(saved[m]) && saved[m] >= 0 && saved[m] <= sizes[m],
      ) &&
      Number.isInteger(saved.points)
    )
      return rollDay(saved, dayNumber());
  } catch {}
  return rollDay(initial, dayNumber());
}

function Choices({ label, prompt, options, answer, solved, win, copy }) {
  const [wrong, setWrong] = useState(null);
  return (
    <>
      <div className="eyebrow">{label}</div>
      <h2 className="challenge-title">{prompt}</h2>
      <div className="answers" lang="pl">
        {options.map((option, i) => (
          <button
            key={option}
            disabled={solved}
            data-result={
              solved && i === answer
                ? "right"
                : !solved && i === wrong
                  ? "wrong"
                  : undefined
            }
            onClick={() => (i === answer ? win() : setWrong(i))}
          >
            {option}
            {solved && i === answer && <Check size={18} />}
          </button>
        ))}
      </div>
      {!solved && wrong !== null && (
        <div role="status" className="mt-4 text-accent">
          {copy.retry}
        </div>
      )}
    </>
  );
}

function WordRound({ step, solved, win, t }) {
  const g = t.game,
    round = Math.floor(step / 5),
    phase = step % 5;

  const [wrong, setWrong] = useState(false);
  const [chosen, choose] = useState([]);
  if (phase === 4) {
    const words = sentences[round];
    const order = round === 0 ? [3, 1, 4, 0, 2] : [2, 3, 1, 0];
    return (
      <>
        <div className="eyebrow">{g.build}</div>
        <h2 className="challenge-title">{t.practice.lines[round]}</h2>
        <div className="assembled" lang="pl">
          {chosen.map((i) => words[i]).join(" ") || "…"}
        </div>
        <div className="options" lang="pl">
          {order.map((i) => (
            <button
              key={i}
              disabled={chosen.includes(i)}
              onClick={() => {
                if (i !== chosen.length) {
                  setWrong(true);
                  return;
                }
                choose([...chosen, i]);
                setWrong(false);
                if (i === words.length - 1) win();
              }}
            >
              {words[i]}
            </button>
          ))}
        </div>
        {wrong && <p role="status">{t.practice.retry}</p>}
      </>
    );
  }
  const base = round * 4;
  const done = phase + (solved ? 1 : 0);
  return (
    <>
      <div className="eyebrow">{g.match}</div>
      <h2 className="challenge-title" lang="pl">
        {vocabulary[base + phase]}
      </h2>
      <div className="answers">
        {[2, 0, 3, 1].map((n) => (
          <button
            key={n}
            disabled={solved || n < phase}
            data-result={
              n < done ? "right" : !solved && wrong === n ? "wrong" : undefined
            }
            onClick={() => {
              if (n === phase) win();
              else setWrong(n);
            }}
          >
            {g.meanings[base + n]}
            {n < done && <Check size={16} />}
          </button>
        ))}
      </div>
      {wrong !== false && !solved && <p role="status">{t.practice.retry}</p>}
    </>
  );
}

export default function Games({ t }) {
  const g = t.game;
  const [mode, setMode] = useState(null);
  const stage = useRef(null);
  const previousMode = useRef(null);
  useEffect(() => {
    if (mode === previousMode.current) return;
    previousMode.current = mode;
    if (stage.current && stage.current.getBoundingClientRect().top < 0)
      stage.current.scrollIntoView({ block: "start", behavior: "instant" });
  }, [mode]);
  const [save, setSave] = useState(null);
  const [temporary, temp] = useState(false);

  const [step, setStep] = useState(0);
  const [solved, solve] = useState(false);
  const [reward, setReward] = useState(0);
  const [roundDay, setRoundDay] = useState(null);
  useEffect(() => {
    const progress = load();
    setSave(progress);
    const requested = new URLSearchParams(window.location.search).get("mode");
    if (modes.includes(requested)) {
      setMode(requested);
      setRoundDay(progress.day);
      setStep(resumeStep(progress, requested));
    }
    const refresh = () => setSave((s) => s && rollDay(s, dayNumber()));
    const timer = setInterval(refresh, 15000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  useEffect(() => {
    if (!save) return;
    try {
      localStorage.setItem(key, JSON.stringify(save));
    } catch {
      temp(true);
    }
  }, [save]);
  useEffect(() => {
    if (mode === "daily" && save.day !== roundDay) {
      setStep(save.daily);
      solve(false);
      setRoundDay(save.day);
    }
  }, [save?.day, mode, roundDay]);
  function changeMode(m) {
    const url = new URL(window.location.href);
    if (m) url.searchParams.set("mode", m);
    else url.searchParams.delete("mode");
    window.history.replaceState(null, "", url);
    setMode(m);
  }
  function start(m) {
    setStep(resumeStep(save, m));
    setRoundDay(save.day);
    solve(false);
    changeMode(m);
  }
  function win() {
    if (solved) return;
    if (mode === "daily" && dayNumber() !== save.day) {
      setSave(rollDay(save, dayNumber()));
      return;
    }
    const updated = award(save, mode, step);
    setReward(updated.points - save.points);
    setSave(updated);
    solve(true);
  }
  const complete = mode && step === sizes[mode];
  const cityIndex =
    mode === "daily"
      ? save.day % 3
      : Math.min(2, Math.floor(step / (mode === "trip" ? 3 : 5)));
  const question = mode === "daily" && dailyQuestions(save.day)[step];
  const line = conversations[step];
  return (
    <section ref={stage} className="wrap games">
      <div className="game-heading">
        <div>
          <h1>{g.title}</h1>
          <p>{g.intro}</p>
        </div>
        <div className="scores">
          <span>
            <Star size={19} />
            {g.points} <b>{save?.points ?? 0}</b>
          </span>
          <span>
            <Flame size={19} />
            {g.streak} <b>{save?.streak ?? 0}</b>
          </span>
        </div>
      </div>
      {!mode ? (
        <div className="game-modes">
          {modes.map((m, i) => (
            <button
              className={"tone" + (i + 5)}
              key={m}
              disabled={!save}
              onClick={() => start(m)}
            >
              <Skyline index={i} />
              <h2>{g[m]}</h2>
              <p>{g[m + "Info"]}</p>
              <span className="mode-progress">
                {save?.[m] ?? 0} / {sizes[m]}
                <ArrowRight size={22} />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className={"game-board tone" + (modes.indexOf(mode) + 5)}>
          <div className="game-side">
            <button className="secondary" onClick={() => changeMode(null)}>
              <ArrowLeft size={18} />
              {g.games}
            </button>
            <h2>{g[mode]}</h2>
            <div className="flex gap-2 items-center font-bold">
              <MapPin size={18} />
              {mode === "daily" ? g.today : cities[cityIndex]} ·{" "}
              {Math.min(step + 1, sizes[mode])} / {sizes[mode]}
            </div>
            <progress value={step + Number(solved)} max={sizes[mode]} />
            <Skyline index={cityIndex} />
          </div>
          <div className="task" key={step}>
            {complete ? (
              <>
                <h2>{g.done}</h2>
                <p className="my-5">
                  {mode === "daily"
                    ? g.tomorrow
                    : g[mode] + " · " + sizes[mode] + " / " + sizes[mode]}
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <button className="button" onClick={() => changeMode(null)}>
                    {g.games}
                    <ArrowRight size={18} />
                  </button>
                  {mode !== "daily" && (
                    <button className="secondary" onClick={() => start(mode)}>
                      <RotateCcw size={16} />
                      {t.practice.restart}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                {mode === "trip" && (
                  <Choices
                    label={g.reply}
                    prompt={
                      <>
                        <span lang="pl">{line[0]}</span>
                        <small>{g.hints[step]}</small>
                      </>
                    }
                    options={line[1]}
                    answer={line[2]}
                    solved={solved}
                    win={win}
                    copy={t.practice}
                  />
                )}
                {mode === "daily" && (
                  <Choices
                    label={g.choose}
                    prompt={g.meanings[question.correct]}
                    options={question.choices.map((i) => vocabulary[i])}
                    answer={question.choices.indexOf(question.correct)}
                    solved={solved}
                    win={win}
                    copy={t.practice}
                  />
                )}
                {mode === "words" && (
                  <WordRound step={step} solved={solved} win={win} t={t} />
                )}
                {solved && (
                  <div className="earned">
                    <b role="status">
                      {t.practice.good} {reward > 0 && "+10"}
                    </b>
                    <button
                      className="button"
                      onClick={() => {
                        setStep(step + 1);
                        solve(false);
                      }}
                    >
                      {t.practice.next}
                      <ArrowRight size={17} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
      <div className="passport">
        <h2>{g.stamps}</h2>
        <div className="seals">
          {cities.map((name, i) => (
            <div
              key={name}
              aria-label={name}
              className={
                (save?.trip || 0) >= (i + 1) * 3 ? "collected" : "pending"
              }
            >
              <Stamp index={i} />
            </div>
          ))}
        </div>
      </div>
      <p className="text-sm">{temporary ? g.unavailable : g.saved}</p>
    </section>
  );
}
