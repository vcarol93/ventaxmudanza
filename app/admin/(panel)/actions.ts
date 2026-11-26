"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type FormState = { error: string } | null;

const STATUSES = ["disponible", "reservado", "vendido"];

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

function parseProduct(formData: FormData) {
  const text = (key: string) => String(formData.get(key) ?? "").trim() || null;

  const title = text("title");
  const price = Number(formData.get("price"));
  const status = String(formData.get("status") ?? "disponible");

  if (!title) return { error: "Falta el título." };
  if (!Number.isFinite(price) || price < 0)
    return { error: "El precio no es válido." };
  if (!STATUSES.includes(status)) return { error: "Estado inválido." };

  const rawQuantity = text("quantity");
  let quantity: number | null = null;
  if (rawQuantity) {
    quantity = Number(rawQuantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      return {
        error: "La cantidad tiene que ser un número entero, de 1 en adelante.",
      };
    }
  }

  const allowedPrefix = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/productos/`;
  let images: string[] = [];
  try {
    const parsed = JSON.parse(String(formData.get("images") ?? "[]"));
    if (Array.isArray(parsed)) {
      images = parsed.filter(
        (u): u is string =>
          typeof u === "string" && u.startsWith(allowedPrefix),
      );
    }
  } catch {}

  return {
    data: {
      title,
      price,
      status,
      description: text("description"),
      condition: text("condition"),
      category: text("category"),
      measures: text("measures"),
      brand: text("brand"),
      model: text("model"),
      author: text("author"),
      quantity,
      pickup_note: text("pickup_note"),
      images,
    },
  };
}

function refresh(id?: string) {
  revalidatePath("/");
  revalidatePath("/admin");
  if (id) revalidatePath(`/producto/${id}`);
}

export async function createProduct(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = parseProduct(formData);
  if ("error" in parsed) return { error: parsed.error as string };

  const supabase = await createClient();
  const { error } = await supabase.from("products").insert(parsed.data);
  if (error) return { error: "No se pudo guardar el producto." };

  refresh();
  redirect("/admin");
}

export async function updateProduct(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const id = String(formData.get("id") ?? "");
  const parsed = parseProduct(formData);
  if ("error" in parsed) return { error: parsed.error as string };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .update(parsed.data)
    .eq("id", id)
    .select("id");

  if (error || !data || data.length === 0) {
    return { error: "No se pudo actualizar el producto." };
  }

  refresh(id);
  redirect("/admin");
}

export async function setStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!STATUSES.includes(status)) return;

  const supabase = await createClient();
  await supabase.from("products").update({ status }).eq("id", id);
  refresh(id);
}

export async function deleteProduct(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  await supabase.from("products").delete().eq("id", id);
  refresh(id);
}
