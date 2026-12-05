import { NextResponse } from "next/server";
import { supabase } from "@/src/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("rsvp_wishes")
    .select("id, name, attendance, message, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Gagal mengambil data ucapan." },
      { status: 500 },
    );
  }

  return NextResponse.json({ wishes: data ?? [] });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const attendance =
      body?.attendance === "Tidak Hadir" ? "Tidak Hadir" : "Hadir";
    const message = String(body?.message ?? "").trim();

    if (!name || !message) {
      return NextResponse.json(
        { error: "Nama dan ucapan wajib diisi." },
        { status: 400 },
      );
    }

    if (name.length > 100 || message.length > 500) {
      return NextResponse.json(
        {
          error: "Nama maksimal 100 karakter dan ucapan maksimal 500 karakter.",
        },
        { status: 400 },
      );
    }

    const { data, error } = await supabase
      .from("rsvp_wishes")
      .insert([{ name, attendance, message }])
      .select("id, name, attendance, message, created_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Gagal menyimpan ucapan ke database." },
        { status: 500 },
      );
    }

    return NextResponse.json({ wish: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 },
    );
  }
}
