import { notFound } from "next/navigation";
import Site from "../../site";
import { languages, routes } from "../../routes";
import az from "../../content/az";
import en from "../../content/en";
import ru from "../../content/ru";
import tr from "../../content/tr";
import pl from "../../content/pl";

const translations = { az, en, ru, tr, pl };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(languages).flatMap((lang) =>
    routes(lang).map((url) => ({ lang, path: url.split("/").slice(2) })),
  );
}
function resolve({ lang, path = [] }) {
  if (!Object.hasOwn(languages, lang)) notFound();
  const page = routes(lang).indexOf("/" + [lang, ...path].join("/"));
  if (page < 0) notFound();
  return { lang, page, t: translations[lang] };
}
export async function generateMetadata({ params }) {
  const { page, t } = resolve(await params);
  if (page === 9)
    return {
      title: t.game.title + " | Polish Harmony",
      description: t.game.intro,
    };
  const course = t.courses[page - 5];
  return {
    title:
      (course?.name ||
        (page === 8 ? t.teachers : page ? t.nav[page] : t.title)) +
      " | Polish Harmony",
    description:
      course?.description ||
      [
        t.intro,
        t.intro,
        t.about[0],
        t.questions.map((q) => q[0]).join(" "),
        t.contact,
      ][page] ||
      t.teachers + " — Afərin, İlahə",
  };
}
export default async function Page({ params }) {
  const props = resolve(await params);
  return <Site key={props.lang + props.page} {...props} />;
}
