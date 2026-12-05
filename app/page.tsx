"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  Gift,
  Copy,
  Check,
  MailOpen,
} from "lucide-react";
import { weddingData } from "@/src/data/weddingData";
import AudioPlayer from "@/src/components/AudioPlayer";
import { Countdown } from "@/src/components/Countdown";
import { RsvpSection } from "@/src/components/RsvpSection";
import GalleryLightbox from "@/src/components/GalleryLightbox";
import {
  TornPaperDivider,
  RibbonIllustration,
  BotanicalSketch,
  PostmarkStamp,
  RoseSketch,
  FloralCornerCluster,
  HandDrawnHeart,
  TwinHeartsSketch,
} from "@/src/components/SketchDecorations";
import {
  PaperScrollProgress,
  TornReveal,
  ParallaxPostcard,
  FloatingSketch,
} from "@/src/components/MotionEffects";
import TornStoryPaper from "@/src/components/TornStoryPaper";

function InvitationContent() {
  const searchParams = useSearchParams();
  // const guestName = searchParams.get("to") || "Tamu Undangan Spesial";
  const rawGuestName = searchParams.get("to")?.trim();

  const guestName = rawGuestName
    ? rawGuestName
        .split(/\s+/)
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(" ")
    : "Tamu Undangan Spesial";

  // 1. Sembunyikan audio player + hapus elemen audio jika ?noAudio=1 atau ?noAudio=true
  const noAudioParam = searchParams.get("noAudio")?.toLowerCase();
  const hideAudio = noAudioParam === "1" || noAudioParam === "true";

  // 2. Volume audio: mendukung ?vol=40 atau ?vol=0.4 (default 1 = 100%)
  const volParam = searchParams.get("vol") ?? searchParams.get("volume");
  const parsedVolume = (() => {
    if (volParam === null) return 1;
    const num = Number(volParam);
    if (Number.isNaN(num)) return 1;
    // Jika diisi angka > 1 (misal 40), anggap persentase (40 / 100 = 0.4)
    const normalized = num > 1 ? num / 100 : num;
    return Math.max(0, Math.min(1, normalized));
  })();

  // 3. Nonaktifkan loop jika ?noLoop=1 atau ?noLoop=true (default true)
  const noLoopParam = searchParams.get("noLoop")?.toLowerCase();
  const isAudioLoop = !(noLoopParam === "1" || noLoopParam === "true");

  const [isOpened, setIsOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const totalGallery = weddingData.gallery.length;

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyRekening = () => {
    navigator.clipboard.writeText(weddingData.gift.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCloseLightbox = () => setLightboxIndex(null);
  const handlePrevPhoto = () =>
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + totalGallery) % totalGallery,
    );
  const handleNextPhoto = () =>
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % totalGallery,
    );

  return (
    <main className="min-h-screen flex justify-center bg-[#3A0F06]">
      {isOpened && <PaperScrollProgress />}

      <div className="w-full max-w-[480px] min-h-screen paper-texture shadow-2xl relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.section
              key="cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.97 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-dvh min-h-[600px] max-h-[900px] paper-texture flex flex-col justify-between items-center py-5 px-6 text-center relative overflow-hidden"
            >
              <FloatingSketch
                className="w-20 h-20 absolute -top-3 -left-3 opacity-70 text-[#5A1B0E]"
                duration={6}
              >
                <FloralCornerCluster className="w-full h-full" />
              </FloatingSketch>
              <FloatingSketch
                className="w-20 h-20 absolute -bottom-3 -right-3 opacity-70 text-[#5A1B0E]"
                duration={6.5}
                yRange={6}
              >
                <FloralCornerCluster className="w-full h-full rotate-180" />
              </FloatingSketch>

              {/* Judul & Nama Pasangan */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7 }}
                className="flex flex-col items-center z-10"
              >
                <RibbonIllustration className="w-24 h-9 mb-1" />
                <p className="text-[20px] uppercase tracking-[0.25em] text-[#5A1B0E]/80">
                  The Wedding Of
                </p>
                <h1 className="font-script text-5xl font-bold text-[#5A1B0E] leading-none mt-20">
                  {weddingData.couple.nickname}
                </h1>
                <TwinHeartsSketch className="w-16 h-10 text-[#5A1B0E] -mt-1" />
              </motion.div>

              {/* Bingkai Prangko Foto Hero */}
              <ParallaxPostcard offset={12} className="relative my-1 z-10">
                <div className="washi-tape w-20 h-5 absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-6 z-10" />
                <div className="postage-stamp w-52 h-56 sm:w-56 sm:h-60">
                  <img
                    src={weddingData.couple.heroPhoto}
                    alt="Couple"
                    className="w-full h-full object-cover sepia-[.15]"
                  />
                </div>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="w-20 h-20 -bottom-5 -right-5 absolute"
                >
                  <PostmarkStamp className="w-28 h-28" />
                </motion.div>
              </ParallaxPostcard>

              {/* Nama Tamu & Tombol Buka */}
              <div className="w-full flex flex-col items-center gap-3 z-10">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.6 }}
                  className="w-full border-t border-b border-dashed border-[#5A1B0E]/40 py-2.5"
                >
                  <p className="text-[11px] italic text-[#5A1B0E]/80">
                    Kepada Yth. Bapak/Ibu/Saudara/i:
                  </p>
                  <p className="font-display font-bold text-lg mt-0.5">
                    {guestName}
                  </p>
                </motion.div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleOpenInvitation}
                  className="px-6 py-2.5 bg-[#5A1B0E] rounded-lg text-[#F4E3C8] text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-2 shadow-lg hover:bg-[#421208] transition cursor-pointer"
                >
                  <MailOpen className="w-4 h-4" /> Buka Undangan
                </motion.button>
              </div>
            </motion.section>
          ) : (
            <motion.div
              key="invitation"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 1. HERO SECTION */}
              <section className="paper-texture paper-layer-shadow pt-12 pb-10 px-6 text-center relative">
                <div className="flex justify-between items-start mb-4">
                  <FloatingSketch
                    className="w-20 h-20 -ml-4 -mt-4 text-[#5A1B0E]"
                    duration={5.5}
                  >
                    <BotanicalSketch className="w-full h-full" />
                  </FloatingSketch>
                  <ParallaxPostcard offset={14}>
                    <PostmarkStamp />
                  </ParallaxPostcard>
                  <FloatingSketch
                    className="w-16 h-16 -mr-2 mt-2 text-[#5A1B0E]/75"
                    duration={6}
                    yRange={5}
                  >
                    <RoseSketch className="w-full h-full" />
                  </FloatingSketch>
                </div>

                <TornReveal delay={0.05}>
                  <p className="text-xs uppercase tracking-[0.25em] mb-2">
                    Save The Date
                  </p>
                  <h1 className="font-script font-bold text-5xl md:text-6xl text-[#5A1B0E] mb-4">
                    {weddingData.couple.nickname}
                  </h1>
                </TornReveal>

                <ParallaxPostcard
                  offset={26}
                  className="relative inline-block my-4"
                >
                  <div className="washi-tape w-28 h-6 absolute -top-3 left-1/2 -translate-x-1/2 rotate-6 z-10" />
                  <div className="postage-stamp w-64 h-80 mx-auto">
                    <img
                      src={weddingData.couple.heroPhoto}
                      alt="Hero"
                      className="w-full h-full object-cover sepia-[.15]"
                    />
                  </div>
                </ParallaxPostcard>

                <TornReveal delay={0.15}>
                  <HandDrawnHeart className="w-9 h-9 mx-auto mt-3 mb-1 text-[#5A1B0E]/85" />
                  <p className="font-display text-xl font-semibold mt-2">
                    {weddingData.event.displayDate}
                  </p>
                  <Countdown targetDate={weddingData.event.dateISO} />
                </TornReveal>
              </section>

              <TornReveal direction="up" className="paper-edge-shadow">
                <TornPaperDivider fill="#5A1B0E" />
              </TornReveal>

              {/* 2. QUOTE SECTION */}
              <section className="paper-texture-maroon paper-layer-shadow text-[#F4E3C8] py-12 px-8 text-center relative overflow-hidden">
                <FloatingSketch
                  className="w-20 h-20 absolute -top-3 -right-3 text-[#F4E3C8]/30 pointer-events-none"
                  duration={6}
                >
                  <FloralCornerCluster className="w-full h-full" />
                </FloatingSketch>
                <FloatingSketch
                  className="w-20 h-20 absolute -bottom-3 -left-3 text-[#F4E3C8]/30 pointer-events-none"
                  duration={6.5}
                >
                  <BotanicalSketch className="w-full h-full" />
                </FloatingSketch>

                <TornReveal>
                  <motion.div
                    animate={{ scale: [1, 1.12, 1] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="inline-block mb-4 text-[#F4E3C8]"
                  >
                    <HandDrawnHeart className="w-10 h-10 mx-auto opacity-90" />
                  </motion.div>
                  <p className="text-xl leading-relaxed opacity-95">
                    {weddingData.quote.arabic}
                  </p>
                  <p className="text-sm italic leading-relaxed opacity-95 mt-10">
                    &ldquo;{weddingData.quote.text}&rdquo;
                  </p>
                  <p className="text-xs uppercase tracking-widest mt-4 font-semibold text-[#F4E3C8]/80">
                    — {weddingData.quote.source} —
                  </p>
                </TornReveal>
              </section>

              <div className="paper-texture-maroon">
                <TornReveal direction="up" className="paper-edge-shadow">
                  <TornPaperDivider fill="#F4E3C8" />
                </TornReveal>
              </div>

              {/* 3. MEMPELAI PRIA & WANITA */}
              <section className="paper-texture paper-layer-shadow py-12 px-6 text-center relative overflow-hidden">
                <TornReveal>
                  <FloatingSketch
                    className="w-28 h-12 mx-auto mb-2"
                    duration={4.5}
                    yRange={4}
                  >
                    <RibbonIllustration className="w-full h-full" />
                  </FloatingSketch>
                  <h2 className="font-script text-4xl font-bold tracking-wide text-[#5A1B0E] mb-2">
                    The Couple
                  </h2>
                  <p className="text-xs mt-2 mb-8 text-[#5A1B0E]/80">
                    Dengan memohon rahmat dan ridho اللَّهُ سُبْحَانَهُ
                    وَتَعَالَى, kami bermaksud menyelenggarakan pernikahan
                    putra-putri kami:
                  </p>
                </TornReveal>

                <TornReveal direction="right" className="relative">
                  <FloatingSketch
                    className="w-14 h-14 absolute top-2 right-4 text-[#5A1B0E]/60 pointer-events-none"
                    duration={5.5}
                  >
                    <RoseSketch className="w-full h-full" />
                  </FloatingSketch>
                  <ParallaxPostcard offset={16}>
                    <div className="postage-stamp w-48 h-56 mx-auto mb-4 -rotate-2">
                      <img
                        src={weddingData.couple.groom.photo}
                        alt="Groom"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </ParallaxPostcard>
                  <h3 className="font-script text-3xl font-bold">
                    {weddingData.couple.groom.fullName}
                  </h3>
                  <p className="text-[1rem] mt-1 px-6 text-[#5A1B0E]/85">
                    {weddingData.couple.groom.parents}
                  </p>
                </TornReveal>

                <TornReveal className="flex flex-col items-center my-4 text-[#5A1B0E]">
                  <TwinHeartsSketch className="w-20 h-14" />
                  {/* <span className="font-script text-3xl -mt-1">&amp;</span> */}
                </TornReveal>

                <TornReveal direction="left" className="relative">
                  <FloatingSketch
                    className="w-14 h-14 absolute top-2 left-4 text-[#5A1B0E]/60 pointer-events-none"
                    duration={6}
                  >
                    <RoseSketch className="w-full h-full" />
                  </FloatingSketch>
                  <ParallaxPostcard offset={16}>
                    <div className="postage-stamp w-48 h-56 mx-auto mb-4 rotate-2">
                      <img
                        src={weddingData.couple.bride.photo}
                        alt="Bride"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </ParallaxPostcard>
                  <h3 className="font-script text-3xl font-bold">
                    {weddingData.couple.bride.fullName}
                  </h3>
                  <p className="text-[1rem] mt-1 px-6 text-[#5A1B0E]/85">
                    {weddingData.couple.bride.parents}
                  </p>
                </TornReveal>
              </section>

              <TornReveal direction="up">
                <TornPaperDivider fill="#5A1B0E" />
              </TornReveal>

              {/* 4. RANGKAIAN ACARA */}
              <section className="paper-texture-maroon text-[#F4E3C8] py-12 px-6">
                <TornReveal className="text-center mb-8">
                  <FloatingSketch
                    className="w-16 h-16 mx-auto mb-1 text-[#F4E3C8]/75"
                    duration={5}
                  >
                    <FloralCornerCluster className="w-full h-full" />
                  </FloatingSketch>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
                    Rangkaian Acara
                  </h2>
                  <p className="text-xs mt-1 opacity-80">
                    Merupakan kehormatan bagi kami apabila Saudara/i berkenan
                    hadir
                  </p>
                </TornReveal>

                <div className="space-y-6 rotate-1">
                  {[weddingData.event.akad, weddingData.event.resepsi].map(
                    (item, index) => (
                      <TornReveal key={index} delay={index * 0.12}>
                        <motion.div
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.25 }}
                          className="paper-texture text-[#5A1B0E] p-6 relative shadow-xl border-4 border-double border-[#5A1B0E]"
                        >
                          <div className="washi-tape w-20 h-5 absolute -top-2.5 left-1/2 rotate-3 -translate-x-1/2" />
                          <HandDrawnHeart className="w-8 h-8 absolute top-3 right-3 text-[#5A1B0E]/55 pointer-events-none" />
                          <h3 className="font-display text-xl font-bold text-center border-b border-dashed border-[#5A1B0E]/40 pb-3">
                            {item.title}
                          </h3>

                          <div className="space-y-2.5 mt-4 text-xs">
                            <div className="flex items-center gap-2.5">
                              <Calendar className="w-4 h-4 shrink-0" />
                              <span>{weddingData.event.displayDate}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <Clock className="w-4 h-4 shrink-0" />
                              <span>{item.time}</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                              <div>
                                <p className="font-bold">{item.venue}</p>
                                <p className="opacity-85">{item.address}</p>
                              </div>
                            </div>
                          </div>

                          <a
                            href={item.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 block w-full rounded-lg py-2 bg-[#5A1B0E] text-[#F4E3C8] text-center text-xs uppercase tracking-widest font-semibold hover:bg-[#421208] transition"
                          >
                            Lihat Lokasi Maps
                          </a>
                        </motion.div>
                      </TornReveal>
                    ),
                  )}
                </div>
              </section>

              <div className="paper-texture-maroon">
                <TornReveal direction="up" className="">
                  <TornPaperDivider fill="#F4E3C8" />
                </TornReveal>
              </div>

              {/* 5. GALERI FOTO + LIGHTBOX */}
              <section className="paper-texture paper-layer-shadow py-12 px-6 text-center">
                <TornReveal>
                  <FloatingSketch
                    className="w-20 h-20 mx-auto mb-1 text-[#5A1B0E]/80"
                    duration={5}
                  >
                    <RoseSketch className="w-full h-full" />
                  </FloatingSketch>
                  <h2 className="font-script text-5xl font-bold  tracking-wider mb-6">
                    Gallery
                  </h2>
                </TornReveal>

                <div className="grid grid-cols-2 gap-4">
                  {weddingData.gallery.map((imgUrl, idx) => (
                    <TornReveal key={idx} delay={idx * 0.08}>
                      <ParallaxPostcard offset={idx % 2 === 0 ? 14 : -14}>
                        <motion.button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          whileHover={{ scale: 1.03, rotate: 0 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ duration: 0.25 }}
                          aria-label={`Perbesar foto galeri ${idx + 1}`}
                          className={`w-full text-left postage-stamp aspect-[3/4] cursor-pointer ${
                            idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`Gallery ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </motion.button>
                      </ParallaxPostcard>
                    </TornReveal>
                  ))}
                </div>

                <div className="mt-12">
                  {/* 2B. STORY SECTION (POTONGAN KERTAS SOEK) */}
                  <TornStoryPaper story={weddingData.story} />
                </div>

                <TornReveal className="mt-6">
                  <TwinHeartsSketch className="w-20 h-14 mx-auto text-[#5A1B0E]/75" />
                </TornReveal>

                <GalleryLightbox
                  images={weddingData.gallery}
                  activeIndex={lightboxIndex}
                  onClose={handleCloseLightbox}
                  onPrev={handlePrevPhoto}
                  onNext={handleNextPhoto}
                />
              </section>

              {/* 6. AMPLOP DIGITAL */}
              <section className="paper-texture  py-8 px-6">
                <TornReveal>
                  <div className="border-2 border-[#5A1B0E] p-6 text-center paper-texture relative overflow-hidden">
                    <FloralCornerCluster className="w-16 h-16 absolute -top-2 -right-2 text-[#5A1B0E]/45 pointer-events-none" />
                    <HandDrawnHeart className="w-9 h-9 mx-auto mb-2 text-[#5A1B0E]" />
                    <h2 className="font-display text-xl font-bold uppercase tracking-wider">
                      Tanda Kasih
                    </h2>
                    <p className="text-xs mt-2 mb-4 text-[#5A1B0E]/80">
                      Kehadiran, doa, dan restu Saudara/i sudah lebih dari cukup
                      bagi kami. Namun jika berkenan memberikan tanda kasih,
                      dapat mengirimkannya melalui:✨
                    </p>

                    <div className="p-4 border border-dashed border-[#5A1B0E]/50 bg-[#F4E3C8]/50">
                      <p className="font-bold text-sm">
                        {weddingData.gift.bankName}
                      </p>
                      <p className="font-display text-3xl font-bold tracking-wider my-1">
                        {weddingData.gift.accountNumber}
                      </p>
                      <p className="text-xs">
                        a.n. {weddingData.gift.accountHolder}
                      </p>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCopyRekening}
                        className="mt-3 rounded-lg inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#5A1B0E] text-[#F4E3C8] text-xs uppercase tracking-wider cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        {copied ? "Tersalin" : "Salin Rekening"}
                      </motion.button>
                    </div>
                  </div>
                </TornReveal>
              </section>

              {/* 7. RSVP & UCAPAN */}
              {/* <section className="paper-texture paper-layer-shadow py-10 px-6">
                <TornReveal className="text-center mb-6">
                  <TwinHeartsSketch className="w-20 h-14 mx-auto mb-1 text-[#5A1B0E]" />
                  <h2 className="font-display text-2xl font-bold uppercase tracking-wider">
                    Konfirmasi & Ucapan
                  </h2>
                </TornReveal>
                <TornReveal delay={0.1}>
                  <RsvpSection />
                </TornReveal>
              </section> */}

              <TornReveal direction="up">
                <TornPaperDivider fill="#5A1B0E" />
              </TornReveal>

              {/* FOOTER */}
              <footer className="paper-texture-maroon paper-layer-shadow text-[#F4E3C8] py-10 px-6 text-center relative overflow-hidden">
                <FloatingSketch
                  className="w-20 h-20 absolute -bottom-3 -right-3 text-[#F4E3C8]/25 pointer-events-none"
                  duration={6}
                >
                  <RoseSketch className="w-full h-full" />
                </FloatingSketch>
                <TornReveal>
                  <HandDrawnHeart className="w-9 h-9 mx-auto mb-2 text-[#F4E3C8]/85" />
                  <p className="font-script text-4xl mb-2">
                    {weddingData.couple.nickname}
                  </p>
                  <p className="text-xs opacity-75">
                    Terima kasih atas doa dan kehadiran Saudara/i
                  </p>
                  <p className="text-xl font-script opacity-75 mt-1">
                    #CHEZingDreamWithFITRI
                  </p>
                  <p className="text-[10px] font-script opacity-75 mt-10">
                    © {new Date().getFullYear()} fitri.vijay.project
                  </p>
                </TornReveal>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>

        {!hideAudio && (
          <AudioPlayer
            audioUrl={weddingData.audioUrl}
            autoPlayTrigger={isOpened}
            volume={parsedVolume}
            loop={isAudioLoop}
          />
        )}
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#5A1B0E]" />}>
      <InvitationContent />
    </Suspense>
  );
}
