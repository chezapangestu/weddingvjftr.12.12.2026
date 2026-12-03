"use client";

import { useState, useRef, useEffect } from "react";
import { Disc3, Pause, Play } from "lucide-react";

interface AudioPlayerProps {
  audioUrl: string;
  autoPlayTrigger: boolean;
  volume?: number; // 0.0 - 1.0 (0.4 = 40%)
  loop?: boolean;
}

export default function AudioPlayer({
  audioUrl,
  autoPlayTrigger,
  volume = 1,
  loop = true,
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAutoPlayedRef = useRef(false);

  // Atur volume (0 - 1) dan status loop setiap props berubah
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const clampedVolume = Math.max(0, Math.min(1, volume));
    audio.volume = clampedVolume;
    audio.loop = loop;
  }, [volume, loop, audioUrl]);

  useEffect(() => {
    if (!autoPlayTrigger || hasAutoPlayedRef.current || !audioRef.current) {
      return;
    }

    hasAutoPlayedRef.current = true;
    audioRef.current.volume = Math.max(0, Math.min(1, volume));
    audioRef.current.loop = loop;

    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [autoPlayTrigger, volume, loop]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = Math.max(0, Math.min(1, volume));
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <audio
        key={audioUrl}
        ref={audioRef}
        src={audioUrl}
        loop={loop}
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? "Pause Musik" : "Play Musik"}
        className="group flex flex-col items-center gap-2 opacity-90 bg-[#5A1B0E] text-[#F4E3C8] border-2 border-[#F4E3C8] px-2 py-2.5 rounded-xl shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
      >
        <Disc3 className={`w-5 h-5 ${isPlaying ? "animate-spin-slow" : ""}`} />
        <span className="text-xs font-medium tracking-wider uppercase hidden sm:inline">
          {isPlaying ? "Pause" : "Play"}
        </span>
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 fill-current" />
        ) : (
          <Play className="w-3.5 h-3.5 fill-current" />
        )}
      </button>
    </div>
  );
}
