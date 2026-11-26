import { Button } from "@/components/ui/button";
import type { ProductStatus } from "@/lib/types";
import { FaWhatsapp } from "react-icons/fa";

type Props = {
  whatsapp: string;
  title: string;
  status: ProductStatus;
  sellerName: string;
};

export function WhatsAppButton({ whatsapp, title, status, sellerName }: Props) {
  if (status === "vendido") {
    return (
      <div className="space-y-3">
        <Button
          size="lg"
          disabled
          className="h-14 w-full rounded-full bg-[#e8dfd2] text-[#a59b91]"
        >
          Producto vendido
        </Button>

        <p className="text-center text-xs leading-relaxed text-[#79716a]">
          Este producto ya encontró un nuevo hogar. ¡Gracias por tu interés!
        </p>
      </div>
    );
  }

  const number = whatsapp.replace(/\D/g, "");

  const text =
    status === "reservado"
      ? `Hola ${sellerName}! Vi que "${title}" figura como reservado. ¿Me avisás si se libera?`
      : `Hola ${sellerName}! Me interesa "${title}" que vi en la web.`;

  const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

  return (
    <div className="space-y-3">
      <Button
        asChild
        size="lg"
        className="group h-14  w-full rounded-full bg-[#20BD5A] text-sm font-semibold text-white shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#20BD5A]/50  sm:text-base"
      >
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3"
        >
          <FaWhatsapp />
          {status === "reservado"
            ? "Consultar si se libera"
            : "Quiero este producto"}
        </a>
      </Button>

      <p className="text-center text-xs leading-relaxed text-[#79716a]">
        {status === "reservado"
          ? `Podés consultar directamente con ${sellerName} por si vuelve a estar disponible.`
          : `La consulta se enviará directamente a ${sellerName}.`}
      </p>
    </div>
  );
}
