"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";
import {
  BotanicalSketch,
  HandDrawnHeart,
  TwinHeartsSketch,
} from "@/src/components/SketchDecorations";
import { FloatingSketch, TornReveal } from "@/src/components/MotionEffects";

interface TornStoryPaperProps {
  title?: string;
  story: string;
}

function renderFormattedStory(rawText: string) {
  // Pisahkan bagian *italic* menggunakan regex non-greedy
  const parts = rawText.split(/(\*[^*]+\*)/g);

  return parts.map((part, partIndex) => {
    const isItalic =
      part.startsWith("*") && part.endsWith("*") && part.length > 2;
    const cleanText = isItalic ? part.slice(1, -1) : part;

    // Pecah baris baru (\n) menjadi <br />
    const lines = cleanText.split("\n");
    const formattedLines = lines.map((line, lineIndex) => (
      <Fragment key={`${partIndex}-${lineIndex}`}>
        {line}
        {lineIndex < lines.length - 1 && <br />}
      </Fragment>
    ));

    if (isItalic) {
      return (
        <em key={partIndex} className="italic font-medium text-[#5A1B0E]">
          {formattedLines}
        </em>
      );
    }

    return <Fragment key={partIndex}>{formattedLines}</Fragment>;
  });
}

export default function TornStoryPaper({
  title = "Our Story",
  story,
}: TornStoryPaperProps) {
  return (
    <section className="paper-texture  text-[#F4E3C8] py-12 px-5 relative overflow-hidden">
      <FloatingSketch
        className="w-20 h-20 -top-2 -left-3 text-[#F4E3C8]/30 pointer-events-none absolute"
        duration={6}
      >
        <BotanicalSketch className="w-full h-full" />
      </FloatingSketch>

      <FloatingSketch
        className="w-16 h-12 -bottom-1 -right-2 text-[#F4E3C8]/35 pointer-events-none absolute"
        duration={5.5}
        yRange={5}
      >
        <TwinHeartsSketch className="w-full h-full" />
      </FloatingSketch>

      <TornReveal className="text-center mb-6">
        <HandDrawnHeart className="w-8 h-8 mx-auto mb-1 text-[#5A1B0E]/85" />
        <h2 className="font-script text-4xl font-bold tracking-wide text-[#5A1B0E]">
          {title}
        </h2>
      </TornReveal>

      <TornReveal delay={0.1}>
        <motion.article
          whileHover={{ y: -3, rotate: -0.3 }}
          transition={{ duration: 0.25 }}
          className="relative mx-auto max-w-md -rotate-[0.5deg] filter drop-shadow-[0_2px_2px_rgba(24,5,2,0.45)]"
        >
          {/* Selotip vintage di bagian atas robekan kertas */}
          <div className="washi-tape w-24 h-5 -top-3.0 left-1/2 -translate-x-1/2 -rotate-6 z-20 absolute" />

          {/* Robekan tepi atas */}
          <svg
            viewBox="0 0 600 22"
            preserveAspectRatio="none"
            className="w-full h-4 block text-[#F4E3C8]"
            aria-hidden="true"
          >
            <path
              d="M0,22 L0,11 L28,5 L58,15 L92,4 L128,14 L164,6 L198,16 L236,5 L274,15 L312,4 L348,14 L386,6 L422,16 L460,5 L498,14 L536,6 L572,15 L600,8 L600,22 Z"
              fill="currentColor"
            />
          </svg>

          {/* Badan kertas paragraf */}
          <div className="paper-texture text-[#5A1B0E] px-6 py-6 relative">
            <p className="text-sm leading-relaxed text-justify text-[#5A1B0E]/90">
              {renderFormattedStory(story)}
            </p>
          </div>

          {/* Robekan tepi bawah */}
          <svg
            viewBox="0 0 600 22"
            preserveAspectRatio="none"
            className="w-full h-4 block text-[#F4E3C8]"
            aria-hidden="true"
          >
            <path
              d="M0,0 L600,0 L600,12 L570,18 L538,8 L504,19 L468,7 L432,17 L396,6 L360,18 L324,7 L288,17 L252,6 L216,18 L180,8 L144,19 L108,7 L72,17 L36,6 L0,15 Z"
              fill="currentColor"
            />
          </svg>
        </motion.article>
      </TornReveal>
    </section>
  );
}
