"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

type AttendanceStatus = "Hadir" | "Tidak Hadir";

interface WishItem {
  id?: number;
  name: string;
  attendance: AttendanceStatus;
  message: string;
  created_at?: string;
}

export function RsvpSection() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<AttendanceStatus>("Hadir");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function loadWishes() {
      try {
        const res = await fetch("/api/rsvp", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) {
          if (active) {
            setFeedback({
              type: "error",
              text: data?.error || "Gagal memuat daftar ucapan.",
            });
          }
        } else if (active && Array.isArray(data.wishes)) {
          setWishes(data.wishes);
        }
      } catch {
        if (active) {
          setFeedback({ type: "error", text: "Gagal memuat daftar ucapan." });
        }
      } finally {
        if (active) setIsLoadingList(false);
      }
    }

    loadWishes();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attendance,
          message: message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data?.error || "Gagal mengirim ucapan. Coba lagi.",
        });
        return;
      }

      if (data?.wish) {
        setWishes((prev) => [data.wish, ...prev]);
      }

      setName("");
      setMessage("");
      setFeedback({
        type: "success",
        text: "Terima kasih, ucapan Saudara/i telah tersimpan.",
      });
    } catch {
      setFeedback({ type: "error", text: "Terjadi kesalahan jaringan." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="border-2 border-dashed border-[#5A1B0E]/40 p-5 paper-texture space-y-4"
      >
        <div>
          <label className="block text-xs uppercase tracking-wider mb-1 font-semibold">
            Nama Tamu
          </label>
          <input
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama Saudara/i..."
            className="w-full px-3 py-2 bg-[#F4E3C8]/70 border border-[#5A1B0E]/30 focus:outline-none focus:border-[#5A1B0E] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider mb-1 font-semibold">
            Konfirmasi Kehadiran
          </label>
          <select
            value={attendance}
            onChange={(e) => setAttendance(e.target.value as AttendanceStatus)}
            className="w-full px-3 py-2 bg-[#F4E3C8]/70 border border-[#5A1B0E]/30 focus:outline-none focus:border-[#5A1B0E] text-sm"
          >
            <option value="Hadir">Ya, Saya Akan Hadir</option>
            <option value="Tidak Hadir">Maaf, Tidak Bisa Hadir</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider mb-1 font-semibold">
            Ucapan & Doa
          </label>
          <textarea
            rows={3}
            required
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
            className="w-full px-3 py-2 bg-[#F4E3C8]/70 border border-[#5A1B0E]/30 focus:outline-none focus:border-[#5A1B0E] text-sm"
          />
        </div>

        {feedback && (
          <p
            className={`text-xs font-medium ${
              feedback.type === "success" ? "text-[#1E5631]" : "text-[#8B1A1A]"
            }`}
          >
            {feedback.text}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 bg-[#5A1B0E] text-[#F4E3C8] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 rounded-md hover:bg-[#421208] disabled:opacity-60 transition cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
        </button>
      </form>

      <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
        {isLoadingList ? (
          <p className="text-xs text-center text-[#5A1B0E]/75 py-4">
            Memuat ucapan...
          </p>
        ) : wishes.length === 0 ? (
          <p className="text-xs text-center text-[#5A1B0E]/75 py-4">
            Belum ada ucapan. Jadilah yang pertama mengirimkan doa.
          </p>
        ) : (
          wishes.map((item, idx) => (
            <div
              key={item.id ?? idx}
              className="p-3.5 paper-texture border-l-4 border-[#5A1B0E] shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm">{item.name}</span>
                <span className="text-[10px] px-2 py-0.5 bg-[#5A1B0E]/10 text-[#5A1B0E] rounded-full flex items-center gap-1 shrink-0">
                  <CheckCircle2 className="w-2.5 h-2.5" /> {item.attendance}
                </span>
              </div>
              <p className="font-medium text-md leading-snug mt-1.5 text-[#5A1B0E]/95">
                {item.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
