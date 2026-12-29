interface ProjectMockupProps {
  id: string;
}

/**
 * Stylized, art-directed UI preview fallback for featured projects
 * if a captured desktop screenshot is unavailable.
 */
export function ProjectMockup({ id }: ProjectMockupProps) {
  switch (id) {
    case "pluvia-ai":
      return (
        <div
          aria-hidden="true"
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#141918] p-4 text-[#e8ece9] select-none sm:p-6"
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(232,236,233,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,236,233,0.18) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[145%] w-[90%] -translate-x-1/2 -translate-y-1/2">
            <svg viewBox="0 0 320 200" className="h-full w-full">
              <defs>
                <radialGradient id="rain-cell-1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#d38a57" stopOpacity="0.55" />
                  <stop offset="60%" stopColor="#589b8d" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#141918" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="rain-cell-2" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#6eb5a6" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#141918" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle
                cx="160"
                cy="100"
                r="34"
                fill="none"
                stroke="rgba(232,236,233,0.18)"
                strokeDasharray="2 3"
              />
              <circle
                cx="160"
                cy="100"
                r="68"
                fill="none"
                stroke="rgba(232,236,233,0.15)"
              />
              <circle
                cx="160"
                cy="100"
                r="102"
                fill="none"
                stroke="rgba(232,236,233,0.1)"
              />
              <ellipse cx="145" cy="92" rx="58" ry="38" fill="url(#rain-cell-1)" />
              <ellipse cx="205" cy="118" rx="44" ry="26" fill="url(#rain-cell-2)" />
              <polygon
                points="116,74 176,62 204,108 158,136 108,112"
                fill="rgba(211,138,87,0.12)"
                stroke="#d38a57"
                strokeWidth="1.2"
                strokeDasharray="4 2"
              />
              <circle cx="116" cy="74" r="3" fill="#d38a57" />
              <circle cx="176" cy="62" r="3" fill="#d38a57" />
              <circle cx="204" cy="108" r="3" fill="#d38a57" />
              <circle cx="158" cy="136" r="3" fill="#d38a57" />
              <circle cx="108" cy="112" r="3" fill="#d38a57" />
            </svg>
            <div className="animate-radar-sweep absolute inset-0 flex items-center justify-center">
              <div className="h-[1px] w-1/2 origin-left translate-x-1/2 bg-gradient-to-r from-[#d38a57]/80 to-transparent" />
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 border border-white/15 bg-black/45 px-2.5 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6eb5a6]" />
              <span className="font-mono text-[9px] tracking-[0.14em] uppercase">
                PLUVIA.AI · RADAR
              </span>
            </div>
            <span className="border border-[#d38a57]/60 bg-[#d38a57]/15 px-2 py-0.5 font-mono text-[9px] tracking-[0.1em] text-[#edb58b] uppercase">
              ✓ VALID POLYGON
            </span>
          </div>

          <div className="absolute right-4 bottom-4 left-4 z-10 flex items-center justify-between gap-3 border border-white/15 bg-black/55 px-3 py-2 backdrop-blur-sm sm:right-6 sm:bottom-6 sm:left-6">
            <div className="flex flex-col">
              <span className="font-mono text-[8px] tracking-[0.14em] text-white/55 uppercase">
                Forecast Loop
              </span>
              <span className="font-mono text-[10px] text-white/90">
                14:20 — 16:40 UTC
              </span>
            </div>
            <div className="flex flex-1 items-center gap-1 px-2">
              {[25, 45, 70, 90, 62, 38, 22].map((bar, i) => (
                <span
                  key={i}
                  className={`flex-1 ${i === 3 ? "bg-[#d38a57]" : "bg-[#6eb5a6]/55"}`}
                  style={{ height: `${Math.max(4, bar * 0.22)}px` }}
                />
              ))}
            </div>
            <span className="font-mono text-[9px] text-[#edb58b]">LIVE</span>
          </div>
        </div>
      );

    case "zingbus":
    case "zingbus-portals":
      return (
        <div
          aria-hidden="true"
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#1b1a17] p-4 text-[#f0e8dd] select-none sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
            <span className="font-mono text-[9px] font-semibold tracking-[0.14em] uppercase">
              ZINGBUS · DEL → MNL
            </span>
            <span className="font-mono text-[8px] text-[#edb58b]">
              +15% AGENT EFF.
            </span>
          </div>

          <div className="mt-4 flex h-[68%] items-stretch gap-3">
            <div className="flex flex-1 flex-col justify-between border border-white/15 bg-[#12110f] p-3">
              <p className="font-mono text-[8px] text-white/45 uppercase">
                Upper Deck Seat Map
              </p>
              <div className="grid grid-cols-6 gap-1.5">
                {[
                  "avail",
                  "book",
                  "sel",
                  "avail",
                  "book",
                  "avail",
                  "avail",
                  "avail",
                  "sel",
                  "book",
                  "avail",
                  "book",
                ].map((status, i) => (
                  <span
                    key={i}
                    className={`h-6 border ${
                      status === "sel"
                        ? "border-[#edb58b] bg-[#d38a57]"
                        : status === "book"
                          ? "border-white/10 bg-white/15"
                          : "border-white/30 bg-transparent"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3 font-mono text-[7px] text-white/55 uppercase">
                <span className="flex items-center gap-1">
                  <i className="h-2 w-2 bg-[#d38a57]" /> Selected
                </span>
                <span className="flex items-center gap-1">
                  <i className="h-2 w-2 bg-white/20" /> Booked
                </span>
                <span className="flex items-center gap-1">
                  <i className="h-2 w-2 border border-white/40" /> Open
                </span>
              </div>
            </div>

            <div className="hidden w-[36%] flex-col justify-between border border-white/15 bg-[#23201b] p-3 sm:flex">
              <div>
                <p className="font-mono text-[8px] text-white/50 uppercase">
                  Selected Seats
                </p>
                <p className="mt-1 font-display text-3xl leading-none text-[#f0e8dd]">
                  U3, U9
                </p>
              </div>
              <div className="border-t border-white/12 pt-2 font-mono text-[10px] text-[#edb58b]">
                ₹1,640
              </div>
            </div>
          </div>
        </div>
      );

    case "postcard-resorts":
    case "postcard-vegnonveg":
    default:
      return (
        <div
          aria-hidden="true"
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#1e1a15] p-5 text-[#f0e8dd] select-none sm:p-7"
        >
          {/* Warm architectural horizon glow */}
          <div className="pointer-events-none absolute -right-12 -bottom-16 h-56 w-56 rounded-full bg-[#c87f4d]/25 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120f0c]/80 to-transparent" />

          {/* Minimal hospitality masthead */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/14 pb-3">
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#edb58b] uppercase">
              The Postcard Hotel
            </span>
            <div className="hidden items-center gap-4 font-mono text-[8px] tracking-[0.14em] text-white/60 uppercase sm:flex">
              <span>Goa</span>
              <span>Coorg</span>
              <span>Gir</span>
              <span>Himalayas</span>
            </div>
          </div>

          {/* Center editorial hospitality statement */}
          <div className="relative z-10 my-auto py-3">
            <p className="font-mono text-[8px] tracking-[0.18em] text-[#d38a57] uppercase">
              Luxury Boutique Hospitality
            </p>
            <p className="mt-2 max-w-md font-display text-3xl leading-[0.95] tracking-[-0.02em] sm:text-5xl">
              Intimate <em className="italic text-[#edb58b]">escapes</em>,
              slowly crafted.
            </p>
          </div>

          {/* Bottom booking rail */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/14 pt-3 font-mono text-[9px] tracking-[0.12em] uppercase">
            <span className="text-white/65">12+ Destinations · Direct Booking</span>
            <span className="border border-[#d38a57]/70 px-2.5 py-1 text-[#edb58b]">
              Explore Stays
            </span>
          </div>
        </div>
      );
  }
}
