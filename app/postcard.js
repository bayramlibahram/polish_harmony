import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Artwork from "./artwork";

const cities = [
  {
    name: "Warszawa",
    image: "/warsaw.png",
    phrase: "O której jest następny tramwaj?",
  },
  {
    name: "Kraków",
    image: "/krakow.png",
    phrase: "Czy możemy przełożyć spotkanie na jutro?",
  },
  {
    name: "Gdańsk",
    image: "/gdansk.png",
    phrase: "Co lubisz robić w wolnym czasie?",
  },
];

export function Stamp({ index }) {
  return (
    <div className="stamp-wrap" aria-hidden="true">
      <div className="stamp">
        <Artwork index={index} />
        <span>POLSKA</span>
      </div>
      <svg
        className="postmark"
        viewBox="0 0 148 78"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="40" cy="39" r="34" />
        <circle cx="40" cy="39" r="29" />
        <path d="M14 29H66M14 49H66" />
        <text
          x="40"
          y="42"
          textAnchor="middle"
          stroke="none"
          fill="currentColor"
          fontSize="9"
          fontWeight="800"
        >
          {cities[index].name.toUpperCase()}
        </text>
        <path d="M35 19h10m-10 39h10M70 25q12 8 25 0t25 0t25 0M74 36q10 8 23 0t25 0t25 0M73 47q10 8 23 0t25 0t25 0" />
      </svg>
    </div>
  );
}

export function Skyline({ index, priority = false }) {
  return (
    <Image
      src={cities[index].image}
      alt={cities[index].name}
      className="skyline"
      width={1419}
      height={1108}
      preload={priority}
      sizes="(max-width:768px) 89vw, 40vw"
    />
  );
}

export function Postcard({ t }) {
  const [index, setIndex] = useState(0);
  const city = cities[index];
  return (
    <div className="postcard" data-reveal="1">
      <div key={index} className="postcard-face" aria-live="polite">
        <Skyline index={index} />
        <div className="postcard-caption">
          <b lang="pl">{city.phrase}</b>
          <p>{t.studio.translations[index]}</p>
        </div>
      </div>
      <div className="postcard-nav">
        <button
          aria-label={t.slider.prev}
          onClick={() => setIndex((index + 2) % 3)}
        >
          <ArrowLeft size={20} />
        </button>
        <span lang="pl">{city.name}</span>
        <button
          aria-label={t.slider.next}
          onClick={() => setIndex((index + 1) % 3)}
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
