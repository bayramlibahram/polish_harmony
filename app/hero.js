import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero({ t, urls, open }) {
  const slides = [
    { heading: t.hero, image: "warsaw", alt: t.city },
    { heading: t.slider.exam, image: "krakow", alt: "Kraków" },
    { heading: t.slider.club, image: "gdansk", alt: "Gdańsk" },
  ];
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const start = useRef(null);
  const course = index ? t.courses[index] : null;
  const { heading } = slides[index];
  function move(step) {
    setDirection(Math.sign(step));
    setIndex((current) => (current + step + slides.length) % slides.length);
  }
  function swipe(e) {
    const origin = start.current;
    start.current = null;
    if (!origin) return;
    const { clientX, clientY } = e.changedTouches[0];
    const dx = clientX - origin.clientX;
    if (Math.abs(dx) > Math.max(48, Math.abs(clientY - origin.clientY) * 1.5))
      move(dx < 0 ? 1 : -1);
  }
  return (
    <section
      className="wrap hero slider"
      aria-label={t.title}
      style={{ "--direction": direction }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onTouchStart={(e) => {
        start.current = e.touches.length === 1 ? e.touches[0] : null;
      }}
      onTouchEnd={swipe}
      onTouchCancel={() => {
        start.current = null;
      }}
    >
      <div className="intro">
        <div aria-live="polite" aria-atomic="true">
          <div className="slide-copy" key={index}>
            <div className="eyebrow">
              <i />
              {course?.name || t.title}
            </div>
            <h1>
              {heading[0]}
              <br />
              <span>
                {heading[1]}
                <svg viewBox="0 0 420 23" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M3 19Q145 -11 416 10Q422 11 415 13Q215 2 9 23Q0 23 3 19"
                  />
                </svg>
              </span>
            </h1>
            <div className="grid">
              {[
                t.intro,
                t.courses[1].description,
                t.courses[2].description,
              ].map((text, i) => (
                <p
                  key={i}
                  className={
                    "col-start-1 row-start-1 mt-0 " +
                    (i === index ? "" : "invisible")
                  }
                >
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="actions">
          <button
            className="button"
            onClick={() =>
              course
                ? open(course.name, t.specific.replace("{course}", course.name))
                : open(t.join, t.message)
            }
          >
            {t.join}
            <ArrowUpRight size={21} />
          </button>
          <div className="grid">
            <Link
              href={urls[index + 5]}
              className={
                "secondary col-start-1 row-start-1 " +
                (course ? "" : "invisible")
              }
            >
              {t.topics}
              <ArrowRight size={18} />
            </Link>
            <a
              href="#courses"
              className={
                "secondary col-start-1 row-start-1 " +
                (course ? "invisible" : "")
              }
            >
              {t.browse}
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="scene">
        {slides.map(({ image, alt }, i) => (
          <Image
            key={image}
            src={"/" + image + ".png"}
            width={1419}
            height={1108}
            alt={alt}
            aria-hidden={index !== i}
            preload={i === 0}
            sizes="(max-width:1023px) 95vw,50vw"
            draggable={false}
            className={index === i ? "active" : ""}
          />
        ))}
      </div>
      <div className="slider-controls">
        <button onClick={() => move(-1)} aria-label={t.slider.prev}>
          <ArrowLeft size={19} />
        </button>
        <div className="flex gap-2 items-center">
          {slides.map(({ heading }, i) => (
            <button
              key={i}
              className="marker"
              aria-label={heading.join(" ")}
              aria-current={index === i ? "true" : undefined}
              onClick={() => move(i - index)}
            />
          ))}
        </div>
        <button onClick={() => move(1)} aria-label={t.slider.next}>
          <ArrowRight size={19} />
        </button>
      </div>
    </section>
  );
}
