import { useEffect } from "react";

export default function useScrollMotion(root) {
  useEffect(() => {
    if (!root.current || !window.IntersectionObserver) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (preference.matches || !target.animate) continue;
          const offset = Number(target.dataset.reveal) || 0;
          const { side } = target.dataset;
          const x = side === "left" ? -1 : side === "right" ? 1 : 0;
          const start = x
            ? "translateX(" + x * Math.min(64, innerWidth * 0.08) + "px)"
            : "translateY(24px)";
          const animation = target.animate(
            [
              { opacity: 0, transform: start },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: x ? 780 : 540,
              delay: innerWidth >= 768 ? offset * 85 : 0,
              easing: "cubic-bezier(.2,.7,.25,1)",
              fill: "backwards",
            },
          );
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    root.current
      .querySelectorAll("[data-reveal]")
      .forEach((node) => observer.observe(node));
    function stop() {
      running.forEach((animation) => animation.cancel());
      running.clear();
    }
    preference.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stop);
      stop();
    };
  }, [root]);
}
