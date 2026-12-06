import type { MetadataRoute } from "next";
import { createPublicClient } from "@/lib/supabase/public";
import type { Product } from "@/lib/types";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sevendexmudanza.vercel.app";

  const supabase = createPublicClient();

  const { data } = await supabase
    .from("products_public")
    .select("id, created_at");

  const products = (data ?? []) as Pick<Product, "id" | "created_at">[];

  const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/producto/${product.id}`,
    lastModified: product.created_at,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...productUrls,
  ];
}
