import Link from "next/link";
import { useId, useState } from "react";

const writing = [
  ["M286 510 Q255 486 277 411 Q300 330 308 409 L298 710", 0.76, 0.35],
  ["M299 640 C321 412 395 300 452 347 C527 419 433 622 288 571", 1.01, 0.44],
  ["M520 476 C493 477 470 596 512 545 Q540 500 514 484", 1.41, 0.16],
  [
    "M568 411 Q529 620 568 576 L606 489 Q592 608 675 495 M619 429 L620 437",
    1.56,
    0.26,
  ],
  ["M693 482 C630 515 747 521 696 598 C651 654 638 566 764 501", 1.82, 0.22],
  ["M771 410 Q745 677 782 544 Q815 458 810 529 Q819 580 855 501", 2.03, 0.23],
];
const letters = [
  [254, 796],
  [340, 864],
  [437, 906],
  [545, 921],
  [659, 905],
  [756, 862],
  [839, 795],
];

export default function Logo({ href }) {
  const id = "brand" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [run, replay] = useState(0);
  return (
    <Link
      href={href}
      className="logo"
      aria-label="Polish Harmony"
      onClick={() => replay((n) => n + 1)}
    >
      <svg
        key={run}
        viewBox="0 0 1080 1080"
        width="90"
        height="90"
        aria-hidden="true"
      >
        <defs>
          <mask
            id={id}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1080"
            height="1080"
          >
            <g
              stroke="white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                className="ink"
                pathLength="1"
                strokeWidth="56"
                d="M873 760 A408 408 0 1 0 223 760"
              />
              {writing.map(([d, delay, duration]) => (
                <path
                  key={delay}
                  className="ink"
                  strokeWidth="58"
                  pathLength="1"
                  d={d}
                  style={{
                    animationDelay: delay + "s",
                    animationDuration: duration + "s",
                  }}
                />
              ))}
            </g>
            {letters.map(([cx, cy], i) => (
              <circle
                key={cx}
                className="brand-letter"
                cx={cx}
                cy={cy}
                r="49"
                fill="white"
                style={{ animationDelay: 2.25 + i * 0.068 + "s" }}
              />
            ))}
          </mask>
        </defs>
        <image
          href="/logo.jpg"
          mask={"url(#" + id + ")"}
          width="1080"
          height="1080"
        />
      </svg>
    </Link>
  );
}
