import Link from "next/link";
import { ProductForm } from "@/components/ProductForm";
import { createProduct } from "../actions";

export default function NuevoPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      {/* Volver */}
      <Link
        href="/admin"
        className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#79716a] transition-colors hover:text-[#d96845]"
      >
        <span className="text-base transition-transform group-hover:-translate-x-1">
          ←
        </span>
        Volver a mis productos
      </Link>

      {/* Encabezado */}
      <header className="mb-9 mt-9 border-b border-[#e6dccd] pb-7">
        <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d96845] sm:text-xs">
          <span className="size-1.5 rounded-full bg-[#d96845]" />
          CATÁLOGO
        </p>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.055em] text-primary sm:text-5xl">
              Nuevo producto<span className="text-[#d96845]">.</span>
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-7 text-[#79716a]">
              Completá los datos para sumar un nuevo artículo al catálogo.
            </p>
          </div>

          <span className="text-4xl" aria-hidden="true">
            📦
          </span>
        </div>
      </header>

      {/* Formulario */}
      <ProductForm action={createProduct} />
    </main>
  );
}
