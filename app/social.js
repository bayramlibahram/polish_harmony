import Image from "next/image";
import instagram from "simple-icons/icons/instagram.svg";
import whatsapp from "simple-icons/icons/whatsapp.svg";
import tiktok from "simple-icons/icons/tiktok.svg";
import threads from "simple-icons/icons/threads.svg";
export const profile = "https://www.instagram.com/polish.harmony/";
export default function Social({ group, expanded = false }) {
  const links = [
    ["Instagram", profile, instagram],
    ["TikTok", "https://www.tiktok.com/@polish.harmony", tiktok],
    ["Threads", "https://www.threads.com/@polish.harmony", threads],
    [
      group,
      "https://chat.whatsapp.com/GjzO49ME58m3ihM8Yg0LbW?mode=ems_copy_t",
      whatsapp,
    ],
  ];
  return (
    <div className={expanded ? "social expanded" : "social"}>
      {links.map(([name, url, icon]) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
        >
          <Image src={icon} alt="" width={21} height={21} />
          {expanded && name}
        </a>
      ))}
    </div>
  );
}
