"use client";

import { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownProps {
  targetDate: string;
}

export function Countdown({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const distance = new Date(targetDate).getTime() - Date.now();
      if (distance <= 0) {
        clearInterval(interval);
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto my-6">
      {items.map((item) => (
        <div
          key={item.label}
          className="border border-[#5A1B0E]/40 bg-[#F4E3C8]/70 py-3 px-2 rounded-sm text-center shadow-sm"
        >
          <div className="font-script text-2xl font-bold text-[#5A1B0E]">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="text-[11px] uppercase tracking-widest text-[#5A1B0E]/80 mt-1">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
