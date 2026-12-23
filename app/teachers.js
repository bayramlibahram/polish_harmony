import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const team = [{ name: "Afərin", photo: "/aferin.jpg" }, { name: "İlahə" }];

export default function Teachers({ t, open, featured = false }) {
  const Heading = featured ? "h2" : "h3";
  return (
    <div className="teachers">
      {team.map(({ name, photo }, index) => (
        <article key={name} data-reveal={index}>
          <div className="flex items-center gap-5 sm:gap-7">
            {photo ? (
              <div className="portrait shrink-0">
                <Image src={photo} alt={name} width={360} height={240} />
              </div>
            ) : (
              <div className="initial shrink-0" aria-hidden="true">
                {name[0]}
              </div>
            )}
            <div>
              <Heading className="font-extrabold text-3xl lg:text-4xl tracking-tight">
                {name}
              </Heading>
              <p className="mt-1 text-sm sm:text-base">{t.role}</p>
            </div>
          </div>
          <blockquote className="teacher-voice">
            {t.studio.bios[index]}
          </blockquote>
          <button
            className="secondary"
            onClick={() =>
              open(name, t.teacherMessage.replace("{name}", name), true)
            }
          >
            {t.ask}
            <ArrowUpRight size={19} />
          </button>
        </article>
      ))}
    </div>
  );
}
