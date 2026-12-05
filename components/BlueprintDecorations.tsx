import React from "react";

type Variant =
  | "hero"
  | "office"
  | "kitchen"
  | "living"
  | "bedroom"
  | "custom"
  | "portfolio"
  | "whyme"
  | "faq"
  | "contact";

interface BlueprintDecorationsProps {
  variant: Variant;
  tone?: "light" | "solid";
}

/**
 * Dekorasi siluet garis tipis arsitektural (Fine-Line Architectural Silhouette)
 * Berada di lapisan latar (z-0, pointer-events-none) dengan opacity rendah
 * agar tidak mengganggu keterbacaan teks maupun interaksi tombol.
 */
export function BlueprintDecorations({
  variant,
  tone = "light",
}: BlueprintDecorationsProps) {
  const strokeColor =
    tone === "solid" ? "rgba(255, 249, 240, 0.24)" : "rgba(158, 107, 67, 0.22)";
  const accentStroke =
    tone === "solid" ? "rgba(62, 42, 30, 0.16)" : "rgba(158, 107, 67, 0.14)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Skala penggaris vertikal di tepi kiri (tampil di semua section utama) */}
      <svg
        className="absolute top-0 left-0 h-full w-6 opacity-50"
        viewBox="0 0 24 600"
        preserveAspectRatio="none"
        fill="none"
      >
        {Array.from({ length: 60 }).map((_, idx) => {
          const y = idx * 10;
          const isMajor = idx % 5 === 0;
          return (
            <line
              key={idx}
              x1="0"
              y1={y}
              x2={isMajor ? 16 : 8}
              y2={y}
              stroke={strokeColor}
              strokeWidth="1"
            />
          );
        })}
      </svg>

      {/* Kontur serat kayu organik di sudut kanan atas/bawah */}
      <svg
        className="absolute -top-6 -right-8 h-64 w-64 opacity-70"
        viewBox="0 0 240 240"
        fill="none"
      >
        <path
          d="M220 10C170 25 140 60 150 105C160 150 205 165 235 190"
          stroke={accentStroke}
          strokeWidth="1.2"
        />
        <path
          d="M230 35C188 48 165 78 173 114C181 150 212 162 238 180"
          stroke={accentStroke}
          strokeWidth="1.1"
        />
        <path
          d="M235 62C205 72 190 95 196 122C202 146 220 155 240 168"
          stroke={accentStroke}
          strokeWidth="1"
        />
      </svg>

      {variant === "hero" && (
        <>
          {/* Lampu gantung & garis skala dimensi di kiri atas */}
          <svg
            className="absolute top-4 left-12 h-44 w-72"
            viewBox="0 0 280 170"
            fill="none"
          >
            <line x1="90" y1="0" x2="90" y2="55" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M55 85 L125 85 L108 55 L72 55 Z" stroke={strokeColor} strokeWidth="1.2" />
            <ellipse cx="90" cy="85" rx="35" ry="6" stroke={strokeColor} strokeWidth="1" />
            <line x1="205" y1="0" x2="205" y2="40" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M175 68 L235 68 L220 40 L190 40 Z" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="25" y1="55" x2="25" y2="85" stroke={accentStroke} strokeWidth="1" />
            <line x1="20" y1="55" x2="30" y2="55" stroke={accentStroke} strokeWidth="1" />
            <line x1="20" y1="85" x2="30" y2="85" stroke={accentStroke} strokeWidth="1" />
          </svg>
          {/* Wireframe meja makan & kursi di kiri bawah */}
          <svg
            className="absolute bottom-0 left-8 h-48 w-96"
            viewBox="0 0 380 180"
            fill="none"
          >
            <rect x="60" y="75" width="210" height="10" rx="2" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="75" y1="85" x2="75" y2="170" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="255" y1="85" x2="255" y2="170" stroke={strokeColor} strokeWidth="1.2" />
            {/* Kursi kiri */}
            <path d="M25 55 Q45 50 55 95 L25 95 Z" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="28" y1="95" x2="22" y2="168" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="52" y1="95" x2="58" y2="168" stroke={strokeColor} strokeWidth="1.1" />
            {/* Kursi tengah */}
            <path d="M140 50 Q165 44 190 50 L186 105 L144 105 Z" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="148" y1="105" x2="144" y2="172" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="182" y1="105" x2="186" y2="172" stroke={strokeColor} strokeWidth="1.1" />
            {/* Kursi kanan */}
            <path d="M275 55 Q295 50 305 95 L275 95 Z" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="278" y1="95" x2="272" y2="168" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="302" y1="95" x2="308" y2="168" stroke={strokeColor} strokeWidth="1.1" />
          </svg>
        </>
      )}

      {variant === "office" && (
        <>
          {/* Garis blueprint vertikal & horizontal serta siluet padat ala 02-office-room-solid.jpg */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1280 720"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Bingkai garis arsitektural tengah-atas & panah arah */}
            <line x1="360" y1="0" x2="360" y2="380" stroke="#FAF8F5" strokeOpacity="0.32" strokeWidth="1.1" />
            <line x1="920" y1="0" x2="920" y2="380" stroke="#3E2A1E" strokeOpacity="0.28" strokeWidth="1.1" />
            <line x1="250" y1="54" x2="1030" y2="54" stroke="#FAF8F5" strokeOpacity="0.44" strokeWidth="1.1" />
            <path d="M258 50 L250 54 L258 58" stroke="#FAF8F5" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M1022 50 L1030 54 L1022 58" stroke="#FAF8F5" strokeOpacity="0.5" strokeWidth="1.2" />

            {/* Lampu gantung kiri atas dengan skala dimensi */}
            <g stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1.35">
              <line x1="185" y1="0" x2="185" y2="92" />
              <path d="M138 132 L232 132 L208 92 L162 92 Z" />
              <ellipse cx="185" cy="132" rx="47" ry="8" />
              <line x1="168" y1="92" x2="156" y2="132" strokeOpacity="0.35" />
              <line x1="202" y1="92" x2="214" y2="132" strokeOpacity="0.35" />

              <line x1="285" y1="0" x2="285" y2="62" />
              <path d="M248 96 L322 96 L304 62 L266 62 Z" />
              <ellipse cx="285" cy="96" rx="37" ry="6" />

              {/* Dimensi kiri lampu */}
              <line x1="98" y1="92" x2="98" y2="132" strokeWidth="1.1" />
              <line x1="90" y1="92" x2="106" y2="92" strokeWidth="1.1" />
              <line x1="90" y1="132" x2="106" y2="132" strokeWidth="1.1" />
              <path d="M94 99 L98 92 L102 99" strokeWidth="1" />
              <path d="M94 125 L98 132 L102 125" strokeWidth="1" />
            </g>

            {/* Siluet kabinet & meja kerja tipis di belakang kartu kiri-tengah */}
            <g stroke="#FAF8F5" strokeOpacity="0.28" strokeWidth="1.1">
              <rect x="85" y="230" width="210" height="110" />
              <line x1="155" y1="230" x2="155" y2="340" />
              <line x1="225" y1="230" x2="225" y2="340" />
              <rect x="385" y="245" width="160" height="95" />
              <line x1="385" y1="285" x2="545" y2="285" />
            </g>

            {/* Siluet meja kerja, lampu arsitek, kursi ergonomis & rak buku di kanan atas */}
            <g stroke="#3E2A1E" strokeOpacity="0.42" strokeWidth="1.35">
              {/* Rak buku / arsip bertingkat */}
              <rect x="985" y="18" width="235" height="255" />
              <line x1="985" y1="82" x2="1220" y2="82" />
              <line x1="985" y1="145" x2="1220" y2="145" />
              <line x1="985" y1="206" x2="1220" y2="206" />
              <line x1="1075" y1="18" x2="1075" y2="273" />
              <line x1="1150" y1="82" x2="1150" y2="273" />
              {/* Buku & binder arsip garis tipis */}
              <rect x="998" y="34" width="12" height="48" />
              <rect x="1012" y="38" width="10" height="44" />
              <rect x="1024" y="32" width="14" height="50" />
              <rect x="1042" y="40" width="11" height="42" />
              <rect x="1165" y="218" width="14" height="55" />
              <rect x="1182" y="218" width="14" height="55" />
              <rect x="1199" y="218" width="14" height="55" />
              <circle cx="1172" cy="232" r="2.5" />
              <circle cx="1189" cy="232" r="2.5" />
              <circle cx="1206" cy="232" r="2.5" />

              {/* Meja kerja & lampu arsitek */}
              <line x1="775" y1="182" x2="975" y2="182" strokeWidth="1.6" />
              <line x1="795" y1="182" x2="795" y2="288" />
              <line x1="955" y1="182" x2="955" y2="288" />
              <path d="M812 182 L832 132 L862 120" />
              <path d="M854 114 L878 128 L864 135 Z" />

              {/* Kursi kantor ergonomis beroda */}
              <path d="M905 135 C922 162 918 195 900 218 L858 218" strokeWidth="1.45" />
              <line x1="878" y1="218" x2="878" y2="264" />
              <line x1="848" y1="264" x2="908" y2="264" />
              <circle cx="852" cy="270" r="4" />
              <circle cx="878" cy="270" r="4" />
              <circle cx="904" cy="270" r="4" />
            </g>

            {/* Kontur serat kayu organik di tepi kiri-tengah & kiri-bawah */}
            <g stroke="#3E2A1E" strokeOpacity="0.3" strokeWidth="1.2">
              <path d="M0 190C45 215 62 270 35 335C18 375 8 395 0 415" />
              <path d="M0 225C30 246 42 288 22 338C10 368 4 385 0 402" />
              <path d="M0 262C18 278 24 306 12 340C4 360 2 375 0 388" />
            </g>

            {/* Siluet kaki meja, kursi wireframe, dan blueprint di bawah 5 kartu produk */}
            <g stroke="#FAF8F5" strokeOpacity="0.45" strokeWidth="1.2">
              {/* Kontur serat kayu kiri bawah */}
              <path d="M0 490C55 520 75 585 45 660C30 692 18 710 0 720" />
              <path d="M0 530C38 555 50 605 28 665C18 690 10 708 0 718" />

              {/* Kaki kursi & meja wireframe di bawah kartu */}
              <line x1="160" y1="620" x2="145" y2="720" />
              <line x1="225" y1="620" x2="240" y2="720" />
              <line x1="295" y1="615" x2="295" y2="720" />
              <line x1="365" y1="615" x2="365" y2="720" />
              <path d="M415 655 L740 655" />
              <path d="M510 660 L585 720" />
              <path d="M620 660 L695 720" />
              <line x1="820" y1="625" x2="808" y2="720" />
              <line x1="895" y1="625" x2="907" y2="720" />
              <line x1="1010" y1="620" x2="1010" y2="720" />
              <line x1="1110" y1="620" x2="1110" y2="720" />
            </g>

            {/* Kontur serat kayu di tepi kanan tengah & kanan bawah */}
            <g stroke="#3E2A1E" strokeOpacity="0.34" strokeWidth="1.25">
              <path d="M1280 240C1220 268 1198 325 1228 395C1244 432 1262 452 1280 468" />
              <path d="M1280 278C1238 302 1222 346 1244 402C1256 432 1268 448 1280 462" />
              <path d="M1280 480C1215 510 1195 570 1225 645C1240 682 1260 705 1280 720" />
              <path d="M1280 520C1235 545 1220 590 1242 652C1254 682 1268 704 1280 718" />
            </g>
          </svg>
        </>
      )}

      {variant === "kitchen" && (
        <>
          {/* Siluet kabinet dapur & cooker hood kiri */}
          <svg className="hidden lg:block absolute top-6 left-10 h-72 w-80" viewBox="0 0 320 280" fill="none">
            <rect x="20" y="20" width="90" height="90" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="65" y1="20" x2="65" y2="110" stroke={strokeColor} strokeWidth="1" />
            <path d="M135 20 L165 20 L165 65 L190 95 L110 95 L135 65 Z" stroke={strokeColor} strokeWidth="1.1" />
            <rect x="210" y="20" width="90" height="90" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="255" y1="20" x2="255" y2="110" stroke={strokeColor} strokeWidth="1" />
            {/* Peralatan gantung */}
            <line x1="205" y1="130" x2="295" y2="130" stroke={accentStroke} strokeWidth="1.1" />
            <line x1="225" y1="130" x2="225" y2="155" stroke={accentStroke} strokeWidth="1" />
            <circle cx="225" cy="162" r="6" stroke={accentStroke} strokeWidth="1" />
            <line x1="250" y1="130" x2="250" y2="158" stroke={accentStroke} strokeWidth="1" />
            <line x1="275" y1="130" x2="275" y2="155" stroke={accentStroke} strokeWidth="1" />
            {/* Meja counter bawah */}
            <rect x="20" y="185" width="260" height="75" stroke={strokeColor} strokeWidth="1.2" />
          </svg>
          {/* Siluet kitchen island & bar stool kanan */}
          <svg className="hidden lg:block absolute top-6 right-8 h-72 w-80" viewBox="0 0 320 280" fill="none">
            <rect x="30" y="20" width="85" height="85" stroke={strokeColor} strokeWidth="1.1" />
            <path d="M140 20 L168 20 L168 62 L195 92 L113 92 L140 62 Z" stroke={strokeColor} strokeWidth="1.1" />
            <rect x="215" y="20" width="85" height="85" stroke={strokeColor} strokeWidth="1.1" />
            <rect x="45" y="175" width="230" height="85" stroke={strokeColor} strokeWidth="1.2" />
            {/* 2 Bar stool */}
            <ellipse cx="115" cy="215" rx="22" ry="6" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="103" y1="221" x2="98" y2="270" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="127" y1="221" x2="132" y2="270" stroke={strokeColor} strokeWidth="1.1" />
            <ellipse cx="205" cy="215" rx="22" ry="6" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="193" y1="221" x2="188" y2="270" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="217" y1="221" x2="222" y2="270" stroke={strokeColor} strokeWidth="1.1" />
          </svg>
        </>
      )}

      {variant === "living" && (
        <>
          {/* Siluet sofa, meja tamu, standing lamp di sisi kiri */}
          <svg className="hidden md:block absolute top-4 left-10 h-44 w-96" viewBox="0 0 380 170" fill="none">
            {/* Sofa perspektif */}
            <rect x="20" y="55" width="140" height="45" rx="4" stroke={strokeColor} strokeWidth="1.2" />
            <rect x="20" y="35" width="140" height="24" rx="3" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="30" y1="100" x2="30" y2="115" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="150" y1="100" x2="150" y2="115" stroke={strokeColor} strokeWidth="1.2" />
            {/* Credenza & TV */}
            <rect x="210" y="20" width="95" height="55" stroke={strokeColor} strokeWidth="1.1" />
            <rect x="200" y="88" width="115" height="32" stroke={strokeColor} strokeWidth="1.2" />
            {/* Standing lamp */}
            <line x1="345" y1="35" x2="345" y2="130" stroke={strokeColor} strokeWidth="1.1" />
            <path d="M330 35 L360 35 L354 15 L336 15 Z" stroke={strokeColor} strokeWidth="1.1" />
          </svg>
          <svg className="hidden md:block absolute bottom-2 left-10 h-44 w-96" viewBox="0 0 380 170" fill="none">
            <rect x="40" y="65" width="150" height="48" rx="4" stroke={strokeColor} strokeWidth="1.2" />
            <rect x="40" y="42" width="150" height="24" rx="3" stroke={strokeColor} strokeWidth="1.1" />
            <rect x="85" y="128" width="80" height="16" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="250" y1="152" x2="360" y2="152" stroke={accentStroke} strokeWidth="1" />
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1={250 + i * 10}
                y1="146"
                x2={250 + i * 10}
                y2="158"
                stroke={accentStroke}
                strokeWidth="1"
              />
            ))}
          </svg>
        </>
      )}

      {variant === "bedroom" && (
        <>
          {/* Siluet tempat tidur, nakas & lemari pakaian di sisi kiri */}
          <svg className="hidden md:block absolute top-4 left-12 h-48 w-96" viewBox="0 0 380 190" fill="none">
            <rect x="45" y="30" width="130" height="55" rx="3" stroke={strokeColor} strokeWidth="1.2" />
            <rect x="60" y="42" width="44" height="24" rx="2" stroke={strokeColor} strokeWidth="1" />
            <rect x="116" y="42" width="44" height="24" rx="2" stroke={strokeColor} strokeWidth="1" />
            <rect x="35" y="85" width="150" height="45" stroke={strokeColor} strokeWidth="1.2" />
            {/* Lampu gantung kamar */}
            <line x1="245" y1="0" x2="245" y2="42" stroke={strokeColor} strokeWidth="1.1" />
            <ellipse cx="245" cy="54" rx="22" ry="12" stroke={strokeColor} strokeWidth="1.1" />
            {/* Lemari */}
            <rect x="290" y="15" width="80" height="145" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="330" y1="15" x2="330" y2="160" stroke={strokeColor} strokeWidth="1" />
          </svg>
          <svg className="hidden md:block absolute bottom-2 left-12 h-44 w-96" viewBox="0 0 380 170" fill="none">
            <rect x="20" y="55" width="140" height="65" rx="3" stroke={strokeColor} strokeWidth="1.2" />
            <rect x="180" y="82" width="45" height="45" stroke={strokeColor} strokeWidth="1.1" />
            <rect x="245" y="62" width="85" height="65" stroke={strokeColor} strokeWidth="1.1" />
            <line x1="245" y1="85" x2="330" y2="85" stroke={strokeColor} strokeWidth="1" />
            <line x1="245" y1="106" x2="330" y2="106" stroke={strokeColor} strokeWidth="1" />
          </svg>
        </>
      )}

      {variant === "custom" && (
        <>
          {/* Siluet blueprint partisi kisi & rak built-in */}
          <svg className="hidden md:block absolute top-8 left-10 h-72 w-72" viewBox="0 0 280 280" fill="none">
            <rect x="15" y="15" width="120" height="220" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="15" y1="70" x2="135" y2="70" stroke={strokeColor} strokeWidth="1" />
            <line x1="15" y1="125" x2="135" y2="125" stroke={strokeColor} strokeWidth="1" />
            <line x1="15" y1="180" x2="135" y2="180" stroke={strokeColor} strokeWidth="1" />
            {/* Kisi vertikal */}
            <rect x="165" y="15" width="75" height="220" stroke={strokeColor} strokeWidth="1.2" />
            {Array.from({ length: 7 }).map((_, i) => (
              <line
                key={i}
                x1={175 + i * 10}
                y1="15"
                x2={175 + i * 10}
                y2="235"
                stroke={strokeColor}
                strokeWidth="1"
              />
            ))}
          </svg>
          <svg className="hidden md:block absolute top-8 right-10 h-72 w-72" viewBox="0 0 280 280" fill="none">
            <rect x="20" y="20" width="230" height="120" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="95" y1="20" x2="95" y2="140" stroke={strokeColor} strokeWidth="1" />
            <line x1="175" y1="20" x2="175" y2="140" stroke={strokeColor} strokeWidth="1" />
            <rect x="55" y="170" width="195" height="80" stroke={strokeColor} strokeWidth="1.2" />
          </svg>
        </>
      )}

      {variant === "whyme" && (
        <>
          {/* Siluet alat tukang & penggaris siku (sesuai 08-whyme-contact-footer.jpg) */}
          <svg className="hidden md:block absolute top-0 left-8 h-full w-64" viewBox="0 0 250 220" fill="none">
            <path d="M10 140 L120 30 L145 55 L35 165 Z" stroke={strokeColor} strokeWidth="1.2" />
            <circle cx="48" cy="45" r="24" stroke={strokeColor} strokeWidth="1.1" />
            <path d="M15 210 L15 110 L115 210" stroke={strokeColor} strokeWidth="1.2" />
          </svg>
          <svg className="hidden md:block absolute top-0 right-8 h-full w-64" viewBox="0 0 250 220" fill="none">
            <rect x="115" y="25" width="95" height="95" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="70" y1="185" x2="235" y2="185" stroke={strokeColor} strokeWidth="1.2" />
            {Array.from({ length: 16 }).map((_, i) => (
              <line
                key={i}
                x1={75 + i * 10}
                y1="185"
                x2={75 + i * 10}
                y2="195"
                stroke={strokeColor}
                strokeWidth="1"
              />
            ))}
          </svg>
        </>
      )}

      {variant === "faq" && (
        <>
          {/* Siluet sketsa kabinet & garis dimensi arsitektural */}
          <svg
            className="hidden md:block absolute bottom-6 left-8 h-64 w-64"
            viewBox="0 0 260 260"
            fill="none"
          >
            <rect x="20" y="30" width="190" height="85" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="83" y1="30" x2="83" y2="115" stroke={strokeColor} strokeWidth="1" />
            <line x1="146" y1="30" x2="146" y2="115" stroke={strokeColor} strokeWidth="1" />
            <rect x="20" y="145" width="190" height="90" stroke={strokeColor} strokeWidth="1.2" />
            <line x1="115" y1="145" x2="115" y2="235" stroke={strokeColor} strokeWidth="1" />
            <line x1="226" y1="30" x2="226" y2="235" stroke={accentStroke} strokeWidth="1" />
            <line x1="220" y1="30" x2="232" y2="30" stroke={accentStroke} strokeWidth="1" />
            <line x1="220" y1="235" x2="232" y2="235" stroke={accentStroke} strokeWidth="1" />
          </svg>
          <svg
            className="hidden md:block absolute top-12 right-10 h-64 w-64"
            viewBox="0 0 260 260"
            fill="none"
          >
            <circle cx="155" cy="105" r="78" stroke={accentStroke} strokeWidth="1.1" strokeDasharray="5 5" />
            <path d="M55 215 H235" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M85 185 L155 105 L215 165" stroke={strokeColor} strokeWidth="1.1" />
            <circle cx="155" cy="105" r="5" stroke={strokeColor} strokeWidth="1.2" />
          </svg>
        </>
      )}

      {variant === "contact" && (
        <>
          {/* Siluet perisai garansi & jabat tangan tipis */}
          <svg className="hidden md:block absolute bottom-4 left-1/3 h-28 w-28" viewBox="0 0 120 120" fill="none">
            <path
              d="M20 62 Q40 42 60 56 Q80 42 100 62 L85 84 Q60 98 35 84 Z"
              stroke={accentStroke}
              strokeWidth="1.3"
            />
          </svg>
          <svg className="hidden md:block absolute top-6 right-12 h-28 w-28" viewBox="0 0 120 120" fill="none">
            <path
              d="M60 15 L95 30 V62 C95 85 78 98 60 106 C42 98 25 85 25 62 V30 Z"
              stroke={accentStroke}
              strokeWidth="1.3"
            />
          </svg>
        </>
      )}
    </div>
  );
}
