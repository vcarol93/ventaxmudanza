import { FaInstagram } from "react-icons/fa";
import { SITE } from "@/lib/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-0 bg-[#f8f3e9] text-primary">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-10 sm:px-8 sm:pt-12 lg:px-12 border-t border-[#e6dccd]">
        <div className="flex items-center justify-between gap-6 ">
          <Link href="/">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
              {SITE.name}
              <span className="text-[#d96845]">.</span>
            </h2>
          </Link>

          <a
            href={SITE.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram de ${SITE.name}`}
            className="group flex size-11 items-center justify-center rounded-full bg-primary text-white border border-white/20 text-ink transition-colors hover:border-[#f3c95f] hover:bg-[#f3c95f]"
          >
            <FaInstagram size={20} />
            <span className="sr-only">Instagram</span>
          </a>
        </div>

        <div className="pt-2 text-start text-xs text-ink">
          © {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
