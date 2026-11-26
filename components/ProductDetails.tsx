import { SITE } from "@/lib/site";
import type { Product } from "@/lib/types";

export function ProductDetails({ product }: { product: Product }) {
  const rows = [
    { label: "Marca", value: product.brand },
    { label: "Modelo", value: product.model },
    { label: "Autor", value: product.author },
    { label: "Condición", value: product.condition },
    {
      label: "Cantidad",
      value: product.quantity ? String(product.quantity) : null,
    },
    { label: "Medidas", value: product.measures },
    { label: "Ubicación", value: SITE.location },
  ].filter((row) => row.value);

  if (rows.length === 0) return null;

  return (
    <section className="border-t border-[#e6dccd] pt-7">
      <div className="flex items-center gap-3">
        <span className="size-1.5 rounded-full bg-[#d96845]" />

        <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d96845] sm:text-xs">
          Detalles del producto
        </h2>
      </div>

      <dl className="mt-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 border-b border-[#e6dccd] py-3.5 last:border-0"
          >
            <dt className="shrink-0 text-sm text-[#79716a]">{row.label}</dt>

            <dd className="text-right text-sm font-semibold text-primary">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
