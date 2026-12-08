"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Home page video. Video file: /public/video/fibre-cast-application.mp4 (replace this file to change it).
 * Plays silently on a loop. Visitors can pause it, and it stays paused for people who have asked
 * their device to reduce motion.
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { v.pause(); setPlaying(false); }
  };

  return (
    <div className="mx-auto w-full max-w-[19rem] sm:max-w-sm">
      <div className="relative">
        <video
          ref={ref}
          className="aspect-[478/850] w-full rounded-3xl bg-navy-100 object-cover shadow-soft ring-1 ring-navy-100"
          src="/video/fibre-cast-application.mp4"
          poster="/video/fibre-cast-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Video showing a blue fibre cast being applied to a leg and ankle"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause video" : "Play video"}
          className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-950/70 text-white backdrop-blur transition hover:bg-navy-950"
        >
          {playing ? <Pause aria-hidden="true" className="h-5 w-5" /> : <Play aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-slate-600">Blue fibre cast application: foot &amp; ankle</p>
    </div>
  );
}
