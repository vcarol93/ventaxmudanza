"use client";

import { Button } from "@/components/ui/button";

export function DeleteButton() {
  return (
    <Button
      type="submit"
      variant="destructive"
      size="sm"
      className="h-9 rounded-full px-4 text-xs text-white hover:border-red-300 hover:bg-red-50 hover:text-red-700"
      onClick={(e) => {
        if (!confirm("¿Borrar este producto? No se puede deshacer.")) {
          e.preventDefault();
        }
      }}
    >
      Borrar
    </Button>
  );
}
