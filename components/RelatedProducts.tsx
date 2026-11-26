import { ProductGrid } from "@/components/ProductGrid";
import type { Product } from "@/lib/types";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d96845] sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-[#d96845]" />
            También te puede interesar
          </p>

          <h2 className="font-display text-3xl font-semibold tracking-[-0.055em] text-primary sm:text-4xl">
            Productos relacionados
            <span className="text-[#d96845]">.</span>
          </h2>
        </div>

        <p className="pb-1 text-xs font-medium text-[#79716a]">
          <span className="font-semibold text-primary">{products.length}</span>{" "}
          {products.length === 1 ? "artículo" : "artículos"}
        </p>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}
