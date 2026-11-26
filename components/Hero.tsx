import { SITE } from "@/lib/site";

const TAPE_TEXT = "Se va todo, a buen precio!";

const floatingEmojis = [
  {
    emoji: "📦",
    className:
      "left-[5%] top-[17%] rotate-[-14deg] text-4xl sm:left-[12%] sm:top-[19%] sm:text-5xl",
  },
  {
    emoji: "🚚",
    className:
      "right-[5%] top-[15%] rotate-[12deg] text-4xl sm:right-[13%] sm:top-[17%] sm:text-5xl",
  },
  {
    emoji: "📍",
    className:
      "bottom-[27%] left-[9%] rotate-[15deg] text-3xl sm:bottom-[25%] sm:left-[20%] sm:text-4xl",
  },
  {
    emoji: "🧳",
    className:
      "bottom-[25%] right-[8%] rotate-[-12deg] text-4xl sm:bottom-[23%] sm:right-[19%] sm:text-5xl",
  },
  {
    emoji: "🪑",
    className:
      "left-[27%] top-[7%] rotate-[-8deg] text-2xl sm:left-[30%] sm:top-[9%] sm:text-3xl",
  },
  {
    emoji: "💡",
    className:
      "right-[25%] bottom-[13%] rotate-[12deg] text-2xl sm:right-[30%] sm:bottom-[12%] sm:text-3xl",
  },
];

function TapeRun() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="flex shrink-0 items-center gap-8 whitespace-nowrap px-7 font-display text-sm font-bold uppercase tracking-[0.12em] text-primary"
        >
          {TAPE_TEXT}
          <span className="size-2 rounded-full bg-[#d96845]" />
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f8f3e9]">
      <div className="relative mx-auto flex min-h-155 max-w-7xl flex-col items-center justify-center px-5 pb-32 pt-20 text-center sm:min-h-172.5 sm:px-8 sm:pb-36 lg:min-h-185">
        <div className="relative z-10 mb-7 inline-flex items-center gap-2 px-4 py-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d96845] sm:text-sm">
            {SITE.eyebrow}
          </span>
        </div>

        <h1 className="relative z-10 max-w-5xl text-balance font-display text-[clamp(3.2rem,8.5vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-primary ">
          {SITE.heroTitle}
        </h1>

        <p className="relative z-10 mt-7 max-w-xl text-base leading-7 text-[#79716a] sm:text-lg sm:leading-8">
          {SITE.description}
        </p>

        <ul className="relative z-10 mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {SITE.highlights.map((highlight) => (
            <li
              key={highlight.text}
              className="inline-flex items-center gap-2 rounded-full border border-[#e4d9c9] bg-white p-2 text-xs font-medium text-[#79716a] sm:text-sm"
            >
              <span aria-hidden="true" className="text-primary">
                {highlight.icon}
              </span>
              {highlight.text}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-9">
          <a
            href="#catalogo"
            className="group inline-flex h-12 items-center rounded-full bg-accent py-2 pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-[#354F6D]"
          >
            Ver el catálogo
            <span className="flex size-8 items-center justify-center  text-lg text-white transition-transform group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
        </div>

        {floatingEmojis.map((item, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`pointer-events-none absolute select-none drop-shadow-[0_5px_5px_rgba(74,48,40,0.08)] ${item.className}`}
          >
            {item.emoji}
          </span>
        ))}

        <span className="absolute left-[18%] top-[42%] size-2 rounded-full bg-[#d96845]/60" />
        <span className="absolute right-[18%] top-[47%] size-2.5 rotate-45 bg-[#f3c95f]" />
        <span className="absolute bottom-[17%] left-[40%] size-1.5 rounded-full bg-[#4a3028]/30" />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-7 -rotate-1 scale-x-105 overflow-hidden border-y border-[#d8b95d] bg-[#f3c95f] py-3"
      >
        <div className="flex w-max animate-[tape_45s_linear_infinite] motion-reduce:animate-none">
          <TapeRun />
          <TapeRun />
        </div>
      </div>
    </section>
  );
}
