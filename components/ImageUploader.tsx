"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import imageCompression from "browser-image-compression";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

const MAX_IMAGES = 8;

type Props = {
  value: string[];
  onChange: (urls: string[]) => void;
  onBusyChange?: (busy: boolean) => void;
};

export function ImageUploader({ value, onChange, onBusyChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(
      0,
      MAX_IMAGES - value.length,
    );
    e.target.value = "";
    if (files.length === 0) return;

    setError(null);
    setUploading(true);
    onBusyChange?.(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("La sesión venció. Volvé a ingresar.");
      setUploading(false);
      onBusyChange?.(false);
      return;
    }

    const uploaded: string[] = [];
    for (const file of files) {
      try {
        const compressed = await imageCompression(file, {
          maxWidthOrHeight: 1200,
          maxSizeMB: 0.3,
          initialQuality: 0.8,
          fileType: "image/jpeg",
          useWebWorker: true,
        });
        const path = `${user.id}/${crypto.randomUUID()}.jpg`;
        const { error: upErr } = await supabase.storage
          .from("productos")
          .upload(path, compressed, {
            contentType: "image/jpeg",
            cacheControl: "31536000",
          });
        if (upErr) throw upErr;
        uploaded.push(
          supabase.storage.from("productos").getPublicUrl(path).data.publicUrl,
        );
      } catch {
        setError("No se pudo subir alguna de las fotos.");
      }
    }

    onChange([...value, ...uploaded]);
    setUploading(false);
    onBusyChange?.(false);
  }

  function remove(url: string) {
    onChange(value.filter((u) => u !== url));
  }

  function makeCover(url: string) {
    onChange([url, ...value.filter((u) => u !== url)]);
  }

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {value.map((url, i) => (
            <div key={url} className="space-y-1">
              <div className="relative aspect-square overflow-hidden rounded-md border">
                <Image
                  src={url}
                  alt={`Foto ${i + 1}`}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                {i === 0 && (
                  <span className="absolute left-1 top-1 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
                    Portada
                  </span>
                )}
              </div>
              <div className="flex gap-1">
                {i !== 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => makeCover(url)}
                  >
                    Portada
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => remove(url)}
                >
                  Quitar
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFiles}
      />
      <Button
        type="button"
        variant="outline"
        disabled={uploading || value.length >= MAX_IMAGES}
        onClick={() => inputRef.current?.click()}
      >
        {uploading
          ? "Subiendo..."
          : `Agregar fotos (${value.length}/${MAX_IMAGES})`}
      </Button>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
