import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { formatPrice, cn } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";

export function ProductCard({ product }: { product: Product }) {
  const isSold = product.status === "vendido";

  return (
    <Link
      href={`/producto/${product.id}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl",
        "border border-[#dce2e9] bg-white",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:border-[#263d59]/40 hover:shadow-[0_12px_30px_rgba(38,61,89,0.10)]",
        isSold && "opacity-75",
      )}
    >
      <div className="relative aspect-4/3 overflow-hidden bg-[#edf1f5]">
        {product.images?.[0] && (
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
            className={cn(
              "object-cover transition-transform duration-500",
              "group-hover:scale-[1.04]",
              isSold && "grayscale",
            )}
          />
        )}

        <div className="absolute left-3 top-3">
          <StatusBadge status={product.status} />
        </div>

        {isSold && (
          <div className="absolute inset-x-0 bottom-0 bg-[#263d59]/85 px-3 py-2 text-center">
            <span className="text-[10px] font-medium tracking-wide text-white">
              Ya encontró otro hogar
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {product.category && (
          <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#d96845]">
            {product.category}
          </span>
        )}

        <h3
          className={cn(
            "line-clamp-2 font-display text-lg leading-snug text-[#263d59]",
            "transition-colors duration-200 group-hover:text-[#d96845]",
          )}
        >
          {product.title}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p
              className={cn(
                "text-lg font-bold tracking-tight text-[#263d59] sm:text-xl",
                isSold && "text-[#8a96a5] line-through",
              )}
            >
              {formatPrice(product.price)}
            </p>

            {product.condition && (
              <p className="mt-1 text-xs text-[#68778a]">{product.condition}</p>
            )}
          </div>

          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#edf1f5] text-[#263d59] transition-colors group-hover:bg-[#f3c95f]">
            <FiArrowUpRight size={17} />
          </span>
        </div>
      </div>
    </Link>
  );
}
