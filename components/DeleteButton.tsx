"use client";

import { Button } from "@/components/ui/button";

export function DeleteButton() {
  return (
    <Button
      type="submit"
      variant="outline"
      size="sm"
      className="h-9 rounded-full border-red-200 px-4 text-xs text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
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
