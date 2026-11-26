export type ProductStatus = "disponible" | "reservado" | "vendido";

// Fila de la tabla products (lo que ve el panel)
export type ProductRow = {
  id: string;
  title: string;
  description: string | null;
  price: number;
  condition: string | null;
  category: string | null;
  measures: string | null;
  images: string[];
  status: ProductStatus;
  created_at: string;
  brand: string | null;
  model: string | null;
  author: string | null;
  quantity: number | null;
  pickup_note: string | null;
};

// Lo que ve el público (vista products_public)
export type Product = ProductRow & {
  contact_whatsapp: string;
  seller_name: string;
};
