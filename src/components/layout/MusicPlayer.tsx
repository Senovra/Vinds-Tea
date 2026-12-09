"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { music } from "@/content/music";
import { cn } from "@/lib/utils";

const PREF = "vinds-music"; // "off" when the visitor turned it off
const POS = "vinds-music-t"; // playback position, kept for the session

export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const raf = useRef(0);
  const wantOn = useRef(true); // the visitor has not switched it off
  const playingRef = useRef(false);
  const [available, setAvailable] = useState(Boolean(music.url));
  const [playing, setPlaying] = useState(false);

  const fadeTo = useCallback((to: number, ms: number, done?: () => void) => {
    const a = audio.current;
    if (!a) return;
    cancelAnimationFrame(raf.current);
    const from = a.volume;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      a.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) raf.current = requestAnimationFrame(step);
      else done?.();
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  const play = useCallback(async () => {
    const a = audio.current;
    if (!a) return false;
    try {
      a.volume = 0;
      await a.play();
      playingRef.current = true;
      setPlaying(true);
      fadeTo(music.volume, 2000);
      return true;
    } catch {
      return false; // the browser has not allowed sound yet
    }
  }, [fadeTo]);

  const pause = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    playingRef.current = false;
    setPlaying(false);
    fadeTo(0, 500, () => a.pause());
  }, [fadeTo]);

  useEffect(() => {
    if (!music.url) return;
    const a = new Audio();
    a.src = music.url;
    a.loop = true;
    a.preload = "auto";
    audio.current = a;
    try {
      wantOn.current = localStorage.getItem(PREF) !== "off";
    } catch {}

    const onError = () => setAvailable(false);
    const onMeta = () => {
      try {
        const t = Number(sessionStorage.getItem(POS));
        if (t > 0 && t < a.duration - 1) a.currentTime = t;
      } catch {}
    };
    a.addEventListener("error", onError);
    a.addEventListener("loadedmetadata", onMeta);

    // Browsers only allow sound after a click, tap or key press. Start on the first one.
    const events = ["click", "keydown", "touchend"] as const;
    const detach = () => events.forEach((e) => window.removeEventListener(e, onGesture, true));
    function onGesture(e: Event) {
      if ((e.target as Element | null)?.closest?.("[data-music-toggle]")) return;
      if (!wantOn.current) return;
      play().then((ok) => {
        if (ok) detach();
      });
    }
    if (wantOn.current) {
      play().then((ok) => {
        if (!ok) events.forEach((e) => window.addEventListener(e, onGesture, true));
      });
    }

    const savePos = () => {
      try {
        sessionStorage.setItem(POS, String(a.currentTime));
      } catch {}
    };
    const onVisibility = () => {
      if (document.hidden) {
        savePos();
        a.pause();
      } else if (playingRef.current) {
        a.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", savePos);

    return () => {
      cancelAnimationFrame(raf.current);
      detach();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", savePos);
      a.removeEventListener("error", onError);
      a.removeEventListener("loadedmetadata", onMeta);
      a.pause();
      a.removeAttribute("src");
      audio.current = null;
    };
  }, [play]);

  const toggle = async () => {
    if (playingRef.current) {
      wantOn.current = false;
      try {
        localStorage.setItem(PREF, "off");
      } catch {}
      pause();
    } else {
      wantOn.current = true;
      try {
        localStorage.removeItem(PREF);
      } catch {}
      await play();
    }
  };

  if (!music.url || !available) return null;

  return (
    <button
      type="button"
      data-music-toggle
      aria-pressed={playing}
      aria-label={playing ? "Turn background music off" : "Turn background music on"}
      onClick={toggle}
      className="fixed bottom-4 right-4 z-[60] flex h-12 items-center gap-3 rounded-full border border-ivory/20 bg-ink/80 pl-4 pr-5 text-ivory backdrop-blur-xl transition-colors hover:bg-ink md:bottom-6 md:right-6"
    >
      <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn("h-full w-[3px] origin-bottom rounded-full bg-current", playing ? "animate-eq" : "scale-y-[0.3]")}
            style={{ animationDelay: `${i * 0.18}s`, animationDuration: `${0.9 + i * 0.15}s` }}
          />
        ))}
      </span>
      <span className="label">{playing ? "Sound on" : "Sound off"}</span>
    </button>
  );
}