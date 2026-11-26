"use client";

import { useActionState, useState } from "react";
import { ImageUploader } from "@/components/ImageUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BOOK_CATEGORY, CATEGORIES, CONDITIONS, SITE } from "@/lib/site";
import type { ProductRow } from "@/lib/types";
import type { ReactNode } from "react";

type FormState = { error: string } | null;

type Props = {
  product?: ProductRow;
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
};

const inputClass =
  "h-11 rounded-xl border-[#e5e2d9] bg-[#fcfbf9] shadow-none focus-visible:ring-[#879783]";

const selectClass =
  "h-11 w-full rounded-xl border border-[#e5e2d9] bg-[#fcfbf9] px-3 text-sm outline-none transition-shadow focus-visible:ring-[3px] focus-visible:ring-[#879783]/40";

const textareaClass =
  "min-h-28 rounded-xl border-[#e5e2d9] bg-[#fcfbf9] shadow-none focus-visible:ring-[#879783]";

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-5 rounded-2xl border border-[#e8e5dc] bg-white p-5 sm:p-7">
      <div>
        <h2 className="font-semibold text-[#292d28]">{title}</h2>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}

export function ProductForm({ product, action }: Props) {
  const [state, formAction, pending] = useActionState(action, null);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState<string>(product?.category ?? "");

  const isBook = category === BOOK_CATEGORY;
  const categories: string[] = [...CATEGORIES];

  // Si el producto tiene una categoría vieja que ya no está en la lista, se conserva como opción.
  if (product?.category && !categories.includes(product.category)) {
    categories.push(product.category);
  }

  return (
    <form action={formAction} className="space-y-5">
      {product && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="images" value={JSON.stringify(images)} />

      <FormSection
        title="Fotos del producto"
        description="Agregá imágenes claras para que se pueda apreciar bien el producto."
      >
        <div className="space-y-2">
          <Label>Imágenes</Label>
          <ImageUploader
            value={images}
            onChange={setImages}
            onBusyChange={setUploading}
          />
        </div>
      </FormSection>

      <FormSection
        title="Información principal"
        description="Los datos que van a identificar al producto en el catálogo."
      >
        <div className="space-y-2">
          <Label htmlFor="title">Título</Label>
          <Input
            id="title"
            name="title"
            required
            defaultValue={product?.title}
            placeholder="Ej: Mesa de comedor de madera"
            className={inputClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">Precio</Label>
            <Input
              id="price"
              name="price"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              required
              defaultValue={product?.price}
              placeholder="Ej: 150000"
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Categoría</Label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              <option value="">Sin especificar</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isBook ? (
          <div className="space-y-2">
            <Label htmlFor="author">Autor (opcional)</Label>
            <Input
              id="author"
              name="author"
              defaultValue={product?.author ?? ""}
              placeholder="Nombre del autor"
              className={inputClass}
            />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="brand">Marca (opcional)</Label>
              <Input
                id="brand"
                name="brand"
                defaultValue={product?.brand ?? ""}
                placeholder="Ej: Samsung"
                className={inputClass}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Modelo (opcional)</Label>
              <Input
                id="model"
                name="model"
                defaultValue={product?.model ?? ""}
                placeholder="Ej: Galaxy"
                className={inputClass}
              />
            </div>
          </div>
        )}
      </FormSection>

      <FormSection
        title="Detalles del producto"
        description="Información adicional para que los interesados sepan qué están comprando."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="condition">Condición</Label>
            <select
              id="condition"
              name="condition"
              defaultValue={product?.condition ?? ""}
              className={selectClass}
            >
              <option value="">Sin especificar</option>
              {CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Cantidad (opcional)</Label>
            <Input
              id="quantity"
              name="quantity"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder="Ej: 3 si es un combo"
              defaultValue={product?.quantity ?? ""}
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Descripción</Label>
          <Textarea
            id="description"
            name="description"
            rows={5}
            defaultValue={product?.description ?? ""}
            placeholder="Contá un poco más sobre el producto, su estado y sus características..."
            className={textareaClass}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="measures">Medidas (opcional)</Label>
          <Input
            id="measures"
            name="measures"
            placeholder="Ej: 120 x 60 x 75 cm"
            defaultValue={product?.measures ?? ""}
            className={inputClass}
          />
        </div>
      </FormSection>

      <FormSection
        title="Retiro y disponibilidad"
        description="Indicaciones para coordinar con la persona interesada."
      >
        <div className="space-y-2">
          <Label htmlFor="pickup_note">Nota de retiro (opcional)</Label>
          <Textarea
            id="pickup_note"
            name="pickup_note"
            rows={3}
            placeholder={`Si lo dejás vacío se muestra: "${SITE.pickupDefault}"`}
            defaultValue={product?.pickup_note ?? ""}
            className={textareaClass}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Estado del producto</Label>
          <select
            id="status"
            name="status"
            defaultValue={product?.status ?? "disponible"}
            className={selectClass}
          >
            <option value="disponible">Disponible</option>
            <option value="reservado">Reservado</option>
            <option value="vendido">Vendido</option>
          </select>
        </div>
      </FormSection>

      {state?.error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      <div className="rounded-2xl border border-[#e8e5dc] bg-[#f3f1e9] p-4 sm:p-5 ">
        <Button
          type="submit"
          className="h-12 w-full rounded-full bg-[#d77b59] text-base font-medium text-white hover:bg-destructive cursor-pointer"
          disabled={pending || uploading}
        >
          {uploading
            ? "Esperá, subiendo fotos..."
            : pending
              ? "Guardando..."
              : product
                ? "Guardar cambios"
                : "Publicar producto"}
        </Button>

        <p className="mt-3 text-center text-xs text-[#77796f]">
          Revisá los datos antes de guardar.
        </p>
      </div>
    </form>
  );
}
