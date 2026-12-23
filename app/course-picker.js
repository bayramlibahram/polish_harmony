import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Skyline } from "./postcard";

export default function CoursePicker({ t, urls, open, children }) {
  const [index, setIndex] = useState(-1);
  const course = t.courses[index];
  return (
    <>
      <div className="goal-title">{t.picker.title}</div>
      <div
        className="goal-list"
        role="group"
        aria-label={t.picker.title}
        data-reveal
      >
        {t.picker.filters.map((goal, i) => (
          <button
            key={goal}
            aria-pressed={index === i - 1}
            onClick={() => setIndex(i - 1)}
          >
            {goal}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {course ? (
          <article key={index} className={"selection tone" + (index + 5)}>
            <div>
              <Skyline index={index} />
              <h3>{course.name}</h3>
              <p>{course.description}</p>
            </div>
            <div className="selection-content">
              <h4>{t.topics}</h4>
              <ul>
                {course.topics.map((topic) => (
                  <li key={topic}>
                    <Check size={18} />
                    {topic}
                  </li>
                ))}
              </ul>
              <div className="actions">
                <button
                  className="button"
                  onClick={() =>
                    open(
                      course.name,
                      t.specific.replace("{course}", course.name),
                    )
                  }
                >
                  {index === 2 ? t.picker.club : t.join}
                  <ArrowUpRight size={19} />
                </button>
                <Link href={urls[5 + index]} className="secondary">
                  {t.picker.details}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </article>
        ) : (
          children
        )}
      </div>
    </>
  );
}
