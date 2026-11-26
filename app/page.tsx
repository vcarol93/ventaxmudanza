import { createPublicClient } from "@/lib/supabase/public";
import { Hero } from "@/components/Hero";
import { CatalogSection } from "@/components/CatalogSection";
import { Footer } from "@/components/Footer";
import type { Product, ProductStatus } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Muebles y artículos usados en venta por mudanza en Buenos Aires",
  description:
    "Encontrá muebles, electrodomésticos y artículos para el hogar en venta por mudanza en Buenos Aires. Consultá disponibilidad y coordiná tu compra por WhatsApp.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Muebles y artículos usados en venta por mudanza",
    description:
      "Descubrí muebles y artículos para el hogar en venta por mudanza. Consultá disponibilidad y coordiná por WhatsApp.",
    url: "/",
    type: "website",
  },
};

export const revalidate = 60;

const ORDER: Record<ProductStatus, number> = {
  disponible: 0,
  reservado: 1,
  vendido: 2,
};

export default async function HomePage() {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("products_public")
    .select("*")
    .order("created_at", { ascending: false });

  const products = ((data ?? []) as Product[]).sort(
    (a, b) => ORDER[a.status] - ORDER[b.status],
  );

  return (
    <>
      <Hero />
      <main>
        <CatalogSection products={products} />
      </main>
      <Footer />
    </>
  );
}
