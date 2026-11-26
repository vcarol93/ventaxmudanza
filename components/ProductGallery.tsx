"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { FiX, FiChevronLeft, FiChevronRight, FiZoomIn } from "react-icons/fi";

export function ProductGallery({
  images,
  title,
  sold,
}: {
  images: string[];
  title: string;
  sold?: boolean;
}) {
  const [current, setCurrent] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const hasMultipleImages = images.length > 1;

  const previousImage = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Cerrar con Escape y navegar con las flechas del teclado
  useEffect(() => {
    if (!isZoomed) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);

      if (e.key === "ArrowLeft" && hasMultipleImages) {
        previousImage();
      }

      if (e.key === "ArrowRight" && hasMultipleImages) {
        nextImage();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isZoomed, hasMultipleImages]);

  if (images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-[#eee7dc] text-xs font-semibold uppercase tracking-widest text-[#a59b91]">
        Sin fotografía disponible
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {/* Imagen principal */}
        <div className="group relative aspect-square overflow-hidden rounded-2xl bg-[#eee7dc]">
          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            aria-label="Ampliar fotografía"
            className="absolute inset-0 z-10 flex cursor-zoom-in items-center justify-center"
          >
            <Image
              src={images[current]}
              alt={`${title} - Foto ${current + 1}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className={cn(
                "object-cover transition-all duration-300 group-hover:scale-[1.02]",
                sold && "opacity-60 grayscale",
              )}
            />

            {/* Indicador de ampliación */}
            <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-medium text-[#293f43] opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <FiZoomIn size={15} />
              Ampliar imagen
            </span>
          </button>

          {/* Contador */}
          {hasMultipleImages && (
            <span className="pointer-events-none absolute bottom-4 right-4 z-20 rounded-full bg-primary/90 px-3 py-2 text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
          )}

          {/* Estado vendido */}
          {sold && (
            <div className="pointer-events-none absolute left-4 top-4 z-20">
              <span className="rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Vendido
              </span>
            </div>
          )}
        </div>

        {/* Miniaturas */}
        {hasMultipleImages && (
          <div className="category-scrollbar flex gap-3 overflow-x-auto p-1">
            {images.map((url, i) => (
              <button
                key={`${url}-${i}`}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-pressed={i === current}
                className={cn(
                  "relative size-20 shrink-0 overflow-hidden rounded-xl bg-[#eee7dc] transition-all sm:size-24",
                  i === current
                    ? "ring-2 ring-primary ring-offset-2"
                    : "opacity-65 hover:opacity-100",
                )}
              >
                <Image
                  src={url}
                  alt=""
                  fill
                  sizes="96px"
                  className={cn(
                    "object-cover transition-transform duration-300 hover:scale-105",
                    sold && "grayscale",
                  )}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Visor ampliado */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setIsZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografía ampliada de ${title}`}
        >
          {/* Cerrar */}
          <button
            type="button"
            onClick={() => setIsZoomed(false)}
            aria-label="Cerrar visor"
            className="absolute right-4 top-4 z-30 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
          >
            <FiX size={24} />
          </button>

          {/* Contador */}
          <span className="absolute left-1/2 top-6 z-30 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium tracking-wider text-white backdrop-blur-sm">
            {current + 1} / {images.length}
          </span>

          {/* Foto ampliada */}
          <div
            className="relative h-full w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[current]}
              alt={`${title} - Foto ${current + 1}`}
              fill
              sizes="100vw"
              priority
              className={cn("object-contain", sold && "grayscale")}
            />
          </div>

          {/* Anterior */}
          {hasMultipleImages && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                previousImage();
              }}
              aria-label="Fotografía anterior"
              className="absolute left-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:left-6"
            >
              <FiChevronLeft size={28} />
            </button>
          )}

          {/* Siguiente */}
          {hasMultipleImages && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Fotografía siguiente"
              className="absolute right-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:right-6"
            >
              <FiChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
