import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Track } from "@/data/config";

export interface MusicState {
  tracks: Track[];
  categories: string[];
  category: string;
  setCategory: (c: string) => void;
  query: string;
  setQuery: (q: string) => void;
  current: Track | null;
  index: number;
  playing: boolean;
  muted: boolean;
  volume: number;
  progress: number;
  error: string | null;
  play: (i?: number) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  setMuted: (m: boolean) => void;
  setVolume: (v: number) => void;
  seek: (fraction: number) => void;
}

/**
 * Playback state lives entirely in this browser tab — nothing is shared
 * between visitors, and nothing plays until the visitor presses play.
 */
export function useMusicPlayer(all: Track[]): MusicState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [volume, setVolumeState] = useState(0.6);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(all.map((t) => t.category).filter(Boolean))) as string[],
    [all]
  );

  const tracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((t) => {
      const inCategory = !category || t.category === category;
      const inQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        (t.artist ?? "").toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [all, category, query]);

  const current = tracks[index] ?? null;

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    audioRef.current = audio;

    const onTime = () => {
      if (audio.duration) setProgress(audio.currentTime / audio.duration);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setIndex((i) => (i + 1) % Math.max(tracks.length, 1));
    const onError = () => setError("load");

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
    // tracks.length only matters for wrap-around, and the ref keeps the
    // element stable, so the listeners are attached once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      audio.muted = muted;
    }
  }, [volume, muted]);

  // Keep the selection valid when the filtered list shrinks.
  useEffect(() => {
    if (index >= tracks.length) setIndex(0);
  }, [tracks.length, index]);

  const play = useCallback(
    (i?: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const target = typeof i === "number" ? i : index;
      const track = tracks[target];
      if (!track) return;
      setError(null);
      setIndex(target);
      if (audio.src !== track.src) audio.src = track.src;
      void audio.play().catch(() => setError("load"));
    },
    [index, tracks]
  );

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    if (audio.paused) play(index);
    else audio.pause();
  }, [current, index, play]);

  const next = useCallback(() => {
    if (!tracks.length) return;
    play((index + 1) % tracks.length);
  }, [index, tracks.length, play]);

  const prev = useCallback(() => {
    if (!tracks.length) return;
    play((index - 1 + tracks.length) % tracks.length);
  }, [index, tracks.length, play]);

  const seek = useCallback((fraction: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = Math.max(0, Math.min(1, fraction)) * audio.duration;
  }, []);

  return {
    tracks,
    categories,
    category,
    setCategory,
    query,
    setQuery,
    current,
    index,
    playing,
    muted,
    volume,
    progress,
    error,
    play,
    toggle,
    next,
    prev,
    setMuted: setMutedState,
    setVolume: setVolumeState,
    seek
  };
}
