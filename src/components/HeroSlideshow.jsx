import { useEffect, useState } from "react";

// Background photos for a hero section: crossfades through `images`, showing
// each for `interval` ms with a slow zoom. Visitors who ask for reduced
// motion see the first photo only. A photo is loaded only when it is about
// to be shown, so the page starts by downloading just the first one.
export default function HeroSlideshow({ images, interval = 6000 }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(1);

  useEffect(() => {
    if (images.length < 2) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    // Start loading the next photo well before it is needed.
    const preload = setTimeout(() => setLoaded((n) => Math.max(n, 2)), 1500);
    const timer = setInterval(() => {
      setIndex((i) => {
        const next = (i + 1) % images.length;
        setLoaded((n) => Math.min(images.length, Math.max(n, next + 2)));
        return next;
      });
    }, interval);
    return () => {
      clearTimeout(preload);
      clearInterval(timer);
    };
  }, [images.length, interval]);

  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {images.slice(0, loaded).map(({ src, position = "center" }, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={i === index ? "hero-slide hero-slide--active" : "hero-slide"}
          decoding="async"
          style={{ objectPosition: position, "--slide-ms": `${interval + 1500}ms` }}
        />
      ))}
    </div>
  );
}
