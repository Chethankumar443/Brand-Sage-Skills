import { useEffect, useState } from "react";

const SLOGANS = [
  { top: "Get your product found,", bottom: "trusted, and ranked." },
  { top: "Rank your product where", bottom: "people actually search." },
  { top: "Built to rank your product", bottom: "in the AI era." },
] as const;

export default function HeroSlogans() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLOGANS.length);
    }, 3400);

    return () => window.clearInterval(id);
  }, [paused]);

  const current = SLOGANS[index];

  return (
    <span
      className="hero-slogans"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span key={index} className="hero-slogans__slide">
        <span className="hero__line">{current.top}</span>
        <span className="hero__line hero__line--accent">{current.bottom}</span>
      </span>
    </span>
  );
}
