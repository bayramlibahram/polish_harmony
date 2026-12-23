import "@fontsource-variable/manrope";
import "../style.css";
import { languages } from "../routes";
import { notFound } from "next/navigation";
export const metadata = { icons: { icon: "/logo.jpg" } };
export default async function Layout({ children, params }) {
  const { lang } = await params;
  if (!Object.hasOwn(languages, lang)) notFound();
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
