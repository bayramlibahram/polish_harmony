import { useEffect } from "react";

export default function useScrollMotion(root, enabled) {
  useEffect(() => {
    if (!enabled || !root.current || !window.IntersectionObserver) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (preference.matches || !target.animate) continue;
          const offset = Number(target.dataset.reveal) || 0;
          const animation = target.animate(
            [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 540,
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
  }, [enabled, root]);
}
