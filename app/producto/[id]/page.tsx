import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createPublicClient } from "@/lib/supabase/public";
import { ProductGallery } from "@/components/ProductGallery";
import { StatusBadge } from "@/components/StatusBadge";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ProductDetails } from "@/components/ProductDetails";
import { RelatedProducts } from "@/components/RelatedProducts";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";
import { formatPrice } from "@/lib/utils";
import type { Product, ProductStatus } from "@/lib/types";

export const revalidate = 60;

const ORDER: Record<ProductStatus, number> = {
  disponible: 0,
  reservado: 1,
  vendido: 2,
};

const RELATED_COUNT = 4;

const getProduct = cache(async (id: string) => {
  const supabase = createPublicClient();

  const { data } = await supabase
    .from("products_public")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  return data as Product | null;
});

async function getRelated(current: Product): Promise<Product[]> {
  const supabase = createPublicClient();

  const { data } = await supabase
    .from("products_public")
    .select("*")
    .neq("id", current.id)
    .order("created_at", { ascending: false });

  const others = ((data ?? []) as Product[]).sort(
    (a, b) => ORDER[a.status] - ORDER[b.status],
  );

  const sameCategory = others.filter(
    (p) => current.category && p.category === current.category,
  );

  const rest = others.filter(
    (p) => p.status !== "vendido" && !sameCategory.includes(p),
  );

  return [...sameCategory, ...rest].slice(0, RELATED_COUNT);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Producto no encontrado",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${product.title} | ${formatPrice(product.price)}`;

  const description = product.description?.trim()
    ? product.description.trim().replace(/\s+/g, " ").slice(0, 160)
    : `${product.title} en venta por mudanza. Consultá disponibilidad, detalles y coordiná por WhatsApp.`;

  const image = product.images?.[0];

  return {
    title,
    description,
    alternates: {
      canonical: `/producto/${id}`,
    },
    openGraph: {
      type: "website",
      locale: "es_AR",
      title,
      description,
      url: `/producto/${id}`,
      siteName: "Se vende por mudanza",
      images: image ? [{ url: image, alt: product.title }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : [],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  const related = await getRelated(product);
  const sold = product.status === "vendido";

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sevendexmudanza.vercel.app";

  const productUrl = `${baseUrl}/producto/${product.id}`;

  const availability = {
    disponible: "https://schema.org/InStock",
    reservado: "https://schema.org/LimitedAvailability",
    vendido: "https://schema.org/SoldOut",
  }[product.status];

  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description:
      product.description ?? `${product.title} en venta por mudanza.`,
    image: product.images,
    url: productUrl,
    sku: product.id,
    category: product.category ?? undefined,
    brand: product.brand
      ? {
          "@type": "Brand",
          name: product.brand,
        }
      : undefined,
    model: product.model ?? undefined,
    itemCondition: "https://schema.org/UsedCondition",
    offers: {
      "@type": "Offer",
      url: productUrl,
      price: product.price,
      priceCurrency: "ARS",
      availability,
      itemCondition: "https://schema.org/UsedCondition",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <main className="min-h-screen bg-[#f8f3e9]">
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-7 sm:px-8 sm:pt-10 lg:px-12">
          {/* Volver */}
          <Link
            href="/#catalogo"
            className="group mb-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#79716a] transition-colors hover:text-[#d96845] sm:mb-10"
          >
            <span className="text-base transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Volver al catálogo
          </Link>

          {/* Producto */}
          <div className="grid items-start gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* Galería sticky - solamente desktop */}
            <div className="min-w-0 md:sticky md:top-8">
              <ProductGallery
                images={product.images}
                title={product.title}
                sold={sold}
              />
            </div>

            {/* Información */}
            <div className="min-w-0 space-y-9 md:space-y-10">
              {/* Encabezado */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  {product.category && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d96845] sm:text-xs">
                      {product.category}
                    </span>
                  )}

                  <StatusBadge status={product.status} />
                </div>

                <h1 className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-primary sm:text-5xl lg:text-[3.5rem]">
                  {product.title}
                </h1>

                {/* Precio */}
                <div className="border-y border-[#e6dccd] py-6">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#79716a]">
                    Precio
                  </p>

                  <p
                    className={
                      sold
                        ? "font-display text-4xl font-semibold leading-none tracking-tight text-[#a59b91] line-through sm:text-5xl"
                        : "font-display text-4xl font-semibold leading-none tracking-tight text-primary sm:text-5xl"
                    }
                  >
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <WhatsAppButton
                whatsapp={product.contact_whatsapp}
                title={product.title}
                status={product.status}
                sellerName={product.seller_name}
              />

              {/* Descripción */}
              {product.description && (
                <section className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-[#d96845]" />
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d96845] sm:text-xs">
                      Descripción
                    </h2>
                  </div>

                  <p className="whitespace-pre-line text-sm leading-7 text-[#79716a] sm:text-base sm:leading-8">
                    {product.description}
                  </p>
                </section>
              )}

              {/* Ficha técnica */}
              <ProductDetails product={product} />

              {/* Retiro y envío */}
              <section className="border-t border-[#e6dccd] pt-7">
                <div className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-[#d96845]" />
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d96845] sm:text-xs">
                    ¿Cómo recibirlo?
                  </h2>
                </div>

                <div className="mt-6 space-y-6">
                  {/* Retiro */}
                  <div className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f3c95f]/30 text-xl">
                      📍
                    </span>

                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-primary">
                        Retiro
                      </h3>

                      <p className="text-sm leading-6 text-[#79716a]">
                        {product.pickup_note ?? SITE.pickupDefault}
                      </p>
                    </div>
                  </div>

                  {/* Envíos */}
                  <div className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f3c95f]/30 text-xl">
                      🚚
                    </span>

                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-primary">
                        Envíos
                      </h3>

                      <p className="text-sm leading-6 text-[#79716a]">
                        El envío queda a cargo del comprador.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Relacionados */}
          <div className="mt-20 border-t border-[#e6dccd] pt-12 sm:mt-28 sm:pt-16">
            <RelatedProducts products={related} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
