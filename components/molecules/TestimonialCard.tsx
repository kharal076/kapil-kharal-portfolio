"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  stars?: number;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
  autoPlayInterval?: number;
}

const AVATAR_COLORS = [
  { bg: "#e8e0d4", text: "#6b5c45" },
  { bg: "#ddd5c8", text: "#5c4e3a" },
  { bg: "#d4cbbf", text: "#52442f" },
  { bg: "#cfc5b8", text: "#4a3c2a" },
  { bg: "#c9bfb2", text: "#433528" },
];

const CARD_W = 320;
const GAP = 16;

export function TestimonialSlider({ testimonials, autoPlayInterval = 4000 }: TestimonialSliderProps) {
  const total = testimonials?.length ?? 0;
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const outerRef = useRef<HTMLDivElement>(null);
  const [outerWidth, setOuterWidth] = useState(700);

  useEffect(() => {
    const update = () => {
      if (outerRef.current) setOuterWidth(outerRef.current.offsetWidth);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const next = useCallback(() => setCurrent((p) => (p + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + total) % total), [total]);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const t = setInterval(next, autoPlayInterval);
    return () => clearInterval(t);
  }, [next, autoPlayInterval, isPaused, total]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  const startX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  const offset = outerWidth / 2 - CARD_W / 2;
  const translateX = offset - current * (CARD_W + GAP);

  if (!total) return <p className="text-center text-sm text-ink-400">No testimonials available</p>;

  return (
  <div
    onMouseEnter={() => setIsPaused(true)}
    onMouseLeave={() => setIsPaused(false)}
    onTouchStart={onTouchStart}
    onTouchEnd={onTouchEnd}
    className="relative"
  >
    {/* Fade edges */}
    <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10" />
    <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10" />

    {/* Track */}
    <div ref={outerRef} className="overflow-hidden py-6">
      <div
        className="flex items-center"
        style={{
          gap: GAP,
          transform: `translateX(${translateX}px)`,
          transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {testimonials.map((t, i) => {
          const isActive = i === current;
          const color = AVATAR_COLORS[i % AVATAR_COLORS.length];
          const stars = t.stars ?? 5;

          return (
            <div
              key={i}
              onClick={() => !isActive && setCurrent(i)}
              className={cn(
                "rounded-3xl p-6 flex flex-col gap-4 transition-all duration-500 backdrop-blur-md",
                isActive
                  ? "scale-105 opacity-100 shadow-2xl z-20"
                  : "scale-90 opacity-40 blur-[1px] z-10"
              )}
              style={{
                width: CARD_W,
                flexShrink: 0,
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(0,0,0,0.05)",
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-500 text-sm">
                {Array.from({ length: stars }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed text-gray-700 italic">
                {t.quote}
              </p>

              {/* Footer */}
              <div className="flex items-center gap-3 mt-auto">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: color.bg, color: color.text }}
                >
                  {t.avatar}
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {t.author}
                  </p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* Navigation */}
    {total > 1 && (
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full bg-white shadow-md hover:scale-110 transition flex items-center justify-center"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === current
                  ? "w-6 bg-black"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              )}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 rounded-full bg-white shadow-md hover:scale-110 transition flex items-center justify-center"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    )}
  </div>
);
}