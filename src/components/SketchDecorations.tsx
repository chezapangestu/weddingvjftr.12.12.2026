interface TornPaperDividerProps {
  fill?: string;
  flip?: boolean;
}

export function TornPaperDivider({
  fill = "#F4E3C8",
  flip = false,
}: TornPaperDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`}
    >
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="w-full h-8 md:h-12 block"
      >
        <path
          d="M0,30 L45,18 L90,35 L140,12 L195,28 L250,15 L310,38 L370,10 L430,32 L490,14 L550,36 L610,16 L670,34 L730,11 L790,30 L850,18 L910,37 L970,14 L1030,33 L1090,16 L1150,29 L1200,20 L1200,60 L0,60 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

interface SketchProps {
  className?: string;
}

export function RibbonIllustration({ className = "w-28 h-12" }: SketchProps) {
  return (
    <svg
      viewBox="0 0 200 80"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M100 38C85 20 55 12 45 26C35 40 65 48 100 38Z"
        stroke="#5A1B0E"
        strokeWidth="2.5"
        fill="#5A1B0E"
        fillOpacity="0.12"
      />
      <path
        d="M100 38C115 20 145 12 155 26C165 40 135 48 100 38Z"
        stroke="#5A1B0E"
        strokeWidth="2.5"
        fill="#5A1B0E"
        fillOpacity="0.12"
      />
      <path
        d="M96 42L72 72L84 68L92 76L100 44"
        stroke="#5A1B0E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M104 42L128 72L116 68L108 76L100 44"
        stroke="#5A1B0E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="100" cy="39" r="6" fill="#5A1B0E" />
    </svg>
  );
}

export function BotanicalSketch({ className = "w-24 h-24" }: SketchProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 100C45 80 70 50 95 20"
        stroke="#5A1B0E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M45 76C35 65 32 52 42 48C50 56 48 68 45 76Z"
        stroke="#5A1B0E"
        strokeWidth="1.5"
        fill="#5A1B0E"
        fillOpacity="0.08"
      />
      <path
        d="M47 74C60 76 72 72 74 62C64 58 54 65 47 74Z"
        stroke="#5A1B0E"
        strokeWidth="1.5"
        fill="#5A1B0E"
        fillOpacity="0.08"
      />
      <path
        d="M68 52C58 42 56 30 65 26C72 34 70 44 68 52Z"
        stroke="#5A1B0E"
        strokeWidth="1.5"
        fill="#5A1B0E"
        fillOpacity="0.08"
      />
      <path
        d="M70 50C82 52 92 48 94 38C85 35 76 42 70 50Z"
        stroke="#5A1B0E"
        strokeWidth="1.5"
        fill="#5A1B0E"
        fillOpacity="0.08"
      />
      <circle cx="96" cy="19" r="3" fill="#5A1B0E" />
    </svg>
  );
}

interface PostmarkStampProps {
  dateText?: string;
  className?: string;
}

export function PostmarkStamp({
  dateText = "12 . 12 . 2026",
  className = "w-24 h-24",
}: PostmarkStampProps) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center border-2 border-[#5A1B0E]/60 rounded-full p-2 text-[#5A1B0E]/80 -rotate-12 select-none ${className}`}
    >
      <span className="text-[9px] tracking-widest uppercase border-b border-[#5A1B0E]/40 pb-0.5">
        POSTAGE PAID
      </span>
      <span className="text-[11px] font-bold my-1">{dateText}</span>
      <span className="text-[8px] tracking-wider uppercase border-t border-[#5A1B0E]/40 pt-0.5">
        BANDUNG • ID
      </span>
    </div>
  );
}

export function RoseSketch({ className = "w-20 h-20" }: SketchProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Kelopak mawar sketsa */}
      <path
        d="M60 32C44 32 34 45 36 60C38 76 52 86 66 84C80 82 88 68 85 54C83 43 73 34 60 32Z"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M60 44C51 44 46 51 47 60C48 68 55 73 63 72C71 71 75 64 73 56C72 49 67 44 60 44Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M57 56C55 60 58 64 62 63C66 62 67 57 64 54"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Daun & tangkai */}
      <path
        d="M60 84C58 96 52 104 44 110"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M57 93C45 89 35 92 32 99C41 102 51 99 57 93Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M58 96C68 95 77 100 79 107C70 108 62 103 58 96Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
    </svg>
  );
}

export function FloralCornerCluster({ className = "w-28 h-28" }: SketchProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ranting utama */}
      <path
        d="M16 124C42 96 74 62 114 24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M52 86C34 82 22 70 24 56C36 60 46 72 52 86Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M68 68C72 50 66 36 54 32C52 45 58 58 68 68Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Bunga kecil 5 kelopak */}
      <circle cx="88" cy="48" r="4" stroke="currentColor" strokeWidth="1.4" />
      <circle
        cx="88"
        cy="39"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle
        cx="96"
        cy="45"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle
        cx="93"
        cy="55"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle
        cx="83"
        cy="55"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle
        cx="80"
        cy="45"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Kuncup */}
      <path
        d="M114 24C118 16 126 14 130 18C127 25 120 27 114 24Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
    </svg>
  );
}

export function HandDrawnHeart({ className = "w-10 h-10" }: SketchProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M40 66C40 66 14 48 14 29C14 20 21 14 29 14C34.5 14 38.5 17 40 21C41.5 17 45.5 14 51 14C59 14 66 20 66 29C66 48 40 66 40 66Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Garis sketsa aksen */}
      <path
        d="M22 25C24 21 28 19 32 19"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

export function TwinHeartsSketch({ className = "w-20 h-14" }: SketchProps) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hati kiri */}
      <path
        d="M44 58C44 58 24 44 24 30C24 23 29 18 35.5 18C40 18 42.8 20.5 44 23.5C45.2 20.5 48 18 52.5 18C59 18 64 23 64 30C64 44 44 58 44 58Z"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Hati kanan sedikit lebih tinggi */}
      <path
        d="M76 48C76 48 59 36 59 24C59 18 63.5 14 69 14C72.8 14 75 16 76 18.5C77 16 79.2 14 83 14C88.5 14 93 18 93 24C93 36 76 48 76 48Z"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="currentColor"
        fillOpacity="0.14"
      />
      {/* Garis lengkung penghubung sketsa */}
      <path
        d="M16 62C38 70 78 68 104 54"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
    </svg>
  );
}
