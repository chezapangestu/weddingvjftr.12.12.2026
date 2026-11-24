"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

type AttendanceStatus = "Hadir" | "Tidak Hadir";

interface WishItem {
  name: string;
  attendance: AttendanceStatus;
  message: string;
}

export function RsvpSection() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<AttendanceStatus>("Hadir");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<WishItem[]>([
    {
      name: "Bima & Keluarga",
      attendance: "Hadir",
      message:
        "Selamat menempuh hidup baru Fitri & Vijay! Semoga menjadi keluarga sakinah mawaddah warahmah.",
    },
    {
      name: "Nadia Putri",
      attendance: "Hadir",
      message:
        "MasyaAllah lancar sampai hari H ya cantik! Sampai ketemu di Bandung.",
    },
  ]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setWishes([
      { name: name.trim(), attendance, message: message.trim() },
      ...wishes,
    ]);
    setName("");
    setMessage("");
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="border-2 border-dashed border-[#5A1B0E]/40 p-5 bg-[#FAF0E1] space-y-4"
      >
        <div>
          <label className="block text-xs uppercase tracking-wider mb-1 font-semibold">
            Nama Tamu
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama Anda"
            className="w-full px-3 py-2 bg-[#F4E3C8]/60 border border-[#5A1B0E]/30 focus:outline-none focus:border-[#5A1B0E] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider mb-1 font-semibold">
            Konfirmasi Kehadiran
          </label>
          <select
            value={attendance}
            onChange={(e) => setAttendance(e.target.value as AttendanceStatus)}
            className="w-full px-3 py-2 bg-[#F4E3C8]/60 border border-[#5A1B0E]/30 focus:outline-none focus:border-[#5A1B0E] text-sm"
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
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
            className="w-full px-3 py-2 bg-[#F4E3C8]/60 border border-[#5A1B0E]/30 focus:outline-none focus:border-[#5A1B0E] text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-[#5A1B0E] text-[#F4E3C8] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 hover:bg-[#421208] transition cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" /> Kirim Ucapan
        </button>
      </form>

      <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
        {wishes.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 bg-[#FAF0E1] border-l-4 border-[#5A1B0E] shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm">{item.name}</span>
              <span className="text-[10px] px-2 py-0.5 bg-[#5A1B0E]/10 text-[#5A1B0E] rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5" /> {item.attendance}
              </span>
            </div>
            <p className="font-script text-xl leading-snug mt-1.5 text-[#5A1B0E]/95">
              {item.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
