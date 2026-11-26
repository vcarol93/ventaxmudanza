"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f3e9] px-5 py-12">
      {/* Detalles decorativos */}
      <span className="pointer-events-none absolute left-[10%] top-[15%] rotate-[-12deg] text-4xl opacity-60 sm:text-5xl">
        📦
      </span>

      <span className="pointer-events-none absolute bottom-[15%] right-[10%] rotate-[12deg] text-4xl opacity-60 sm:text-5xl">
        🪑
      </span>

      <span className="pointer-events-none absolute right-[20%] top-[20%] size-2 rotate-45 bg-[#f3c95f]" />

      <div className="relative z-10 w-full max-w-md">
        {/* Encabezado */}
        <div className="mb-9 text-center">
          <Link
            href="/"
            className="mb-8 inline-block font-display text-xl font-semibold tracking-tighter text-primary transition-colors hover:text-[#d96845]"
          >
            Se vende x mudanza<span className="text-[#d96845]">.</span>
          </Link>

          <p className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d96845] sm:text-xs">
            <span className="size-1.5 rounded-full bg-[#d96845]" />
            PANEL PRIVADO
          </p>

          <h1 className="font-display text-4xl font-semibold tracking-[-0.055em] text-primary sm:text-5xl">
            ¡Qué bueno verte!
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#79716a]">
            Ingresá para administrar tus productos y mantener todo en orden.
          </p>
        </div>

        {/* Formulario */}
        <div className="rounded-2xl border border-[#e6dccd] bg-white p-6 shadow-[0_12px_40px_rgba(74,48,40,0.05)] sm:p-8">
          <div className="mb-7">
            <h2 className="font-display text-xl font-semibold tracking-tight text-primary">
              Panel de administración
            </h2>

            <p className="mt-2 text-sm text-[#79716a]">
              Iniciá sesión para continuar.
            </p>
          </div>

          <form action={formAction} className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-xs font-semibold text-primary"
              >
                Email
              </Label>

              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="tu@email.com"
                className="h-12 rounded-xl border-[#e5d9c9] bg-[#fcfaf6] px-4 text-sm text-[#4a3028] shadow-none placeholder:text-[#a59b91] focus-visible:border-[#d96845] focus-visible:ring-[#d96845]/20"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-xs font-semibold text-primary"
              >
                Contraseña
              </Label>

              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Tu contraseña"
                className="h-12 rounded-xl border-[#e5d9c9] bg-[#fcfaf6] px-4 text-sm text-[#4a3028] shadow-none placeholder:text-[#a59b91] focus-visible:border-[#d96845] focus-visible:ring-[#d96845]/20"
              />
            </div>

            {state?.error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {state.error}
              </p>
            )}

            <Button
              type="submit"
              disabled={pending}
              className="group h-12 w-full rounded-full bg-primary text-sm font-semibold text-white shadow-none transition-all hover:-translate-y-0.5 hover:bg-[#354f6d]"
            >
              {pending ? "Ingresando..." : "Ingresar al panel"}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
