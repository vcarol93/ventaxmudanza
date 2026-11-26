"use client";

import { useMemo, useState } from "react";
import { FiSearch, FiArrowRight, FiX } from "react-icons/fi";
import { ProductGrid } from "@/components/ProductGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES } from "@/lib/site";
import type { Product } from "@/lib/types";

const PAGE_SIZE = 12;

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function CatalogSection({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Todos");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const availableCategories = useMemo(
    () => CATEGORIES.filter((c) => products.some((p) => p.category === c)),
    [products],
  );

  const filtered = useMemo(() => {
    const q = normalize(query.trim());

    return products.filter((p) => {
      if (category !== "Todos" && p.category !== category) return false;
      if (!q) return true;

      const haystack = normalize(
        [p.title, p.description, p.brand, p.model, p.author, p.category]
          .filter(Boolean)
          .join(" "),
      );

      return haystack.includes(q);
    });
  }, [products, query, category]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;
  const isFiltering = query.trim() !== "" || category !== "Todos";

  function changeCategory(c: string) {
    setCategory(c);
    setVisible(PAGE_SIZE);
  }

  function changeQuery(q: string) {
    setQuery(q);
    setVisible(PAGE_SIZE);
  }

  function clearFilters() {
    setQuery("");
    setCategory("Todos");
    setVisible(PAGE_SIZE);
  }

  return (
    <section
      id="catalogo"
      className="scroll-mt-6 bg-[#f8f3e9] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 border-b border-[#e6dccd] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d96845] sm:text-[11px]">
              <span className="size-1.5 rounded-full bg-[#d96845]" />
              EXPLORÁ LAS OPORTUNIDADES
            </p>

            <h2 className="font-display text-4xl font-semibold tracking-[-0.055em] text-primary sm:text-5xl">
              El catálogo<span className="text-[#d96845]">.</span>
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#79716a] sm:text-base">
              Encontrá ese objeto que estabas buscando.
            </p>
          </div>

          <p className="text-sm font-medium text-[#79716a] sm:pb-1">
            <span className="font-semibold text-primary">
              {products.length}
            </span>{" "}
            {products.length === 1 ? "artículo" : "artículos"} en el catálogo
          </p>
        </div>

        <div className="flex flex-col gap-5 py-7">
          <div className="relative max-w-xl">
            <FiSearch
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#978a7e]"
              size={18}
            />

            <Input
              type="search"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder="¿Qué estás buscando?"
              aria-label="Buscar productos"
              className="h-12 rounded-xl border-[#e5d9c9] bg-white pl-11 pr-8 text-sm text-primary shadow-none placeholder:text-[#a59b91] focus-visible:border-[#d96845] focus-visible:ring-[#d96845]/20 sm:h-13 sm:text-base"
            />
          </div>

          <div className="category-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
            {["Todos", ...availableCategories].map((c) => {
              const active = category === c;

              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => changeCategory(c)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer  ${
                    active
                      ? " bg-accent text-white hover:bg-destructive"
                      : "border-[#e5d9c9] bg-white/60 text-[#66564b] hover:border-[#c9b9a5] hover:bg-white"
                  }`}
                >
                  {c === "Todos" ? "Ver todo" : c}
                </button>
              );
            })}
          </div>

          {isFiltering && (
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-[#79716a]">
                {filtered.length}{" "}
                {filtered.length === 1 ? "resultado" : "resultados"}
                {query.trim() && ` para “${query.trim()}”`}
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-[#d96845] transition-colors hover:text-[#4a3028]"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dfd2c1] bg-white/60 px-5 py-20 text-center">
            <p className="font-display text-2xl font-semibold text-primary-foreground">
              No encontramos eso.
            </p>

            <p className="mt-2 text-sm text-primary-foreground">
              Probá con otra búsqueda o categoría.
            </p>

            {/* {isFiltering && (
              <Button
                type="button"
                onClick={clearFilters}
                className="mt-6 h-11 rounded-full bg-primary-foreground px-6 text-white hover:bg-primary"
              >
                Ver todo el catálogo
              </Button>
            )} */}
          </div>
        ) : (
          <>
            <ProductGrid products={shown} />

            {remaining > 0 && (
              <div className="flex justify-center pt-12">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="group h-12 rounded-full border-[#dfd2c1] bg-white/60 px-6 text-sm font-semibold text-[#4a3028] hover:border-[#4a3028] hover:bg-[#4a3028] hover:text-white"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                >
                  Cargar más ({remaining})
                  <FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
