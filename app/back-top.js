import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackTop({ label }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function update() {
      setVisible(window.scrollY > Math.min(360, window.innerHeight * 0.5));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  function back() {
    document.querySelector("#top .logo")?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <button
      type="button"
      className="back-top"
      data-visible={visible}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={back}
      aria-label={label}
    >
      <ArrowUp size={21} />
    </button>
  );
}
