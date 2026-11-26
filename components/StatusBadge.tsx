import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductStatus } from "@/lib/types";

const STYLES: Record<ProductStatus, { label: string; className: string }> = {
  disponible: {
    label: "Disponible",
    className: "bg-[#DBFCE7] text-[#008236] border border-[#008236]",
  },
  reservado: {
    label: "Reservado",
    className: "bg-[#FEF3C6] text-[#BB4D00] border border-[#BB4D00]",
  },
  vendido: {
    label: "Vendido",
    className: "bg-[#FFE2E2] text-[#CD1931] border border-[#CD1931]",
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: ProductStatus;
  className?: string;
}) {
  const s = STYLES[status];
  return (
    <Badge
      className={cn(
        "rounded-full border-0 px-2.5 py-1 text-xs font-semibold",
        s.className,
        className,
      )}
    >
      {s.label}
    </Badge>
  );
}
