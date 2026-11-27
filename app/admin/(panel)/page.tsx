import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { logout, setStatus, deleteProduct } from "./actions";
import { StatusBadge } from "@/components/StatusBadge";
import { DeleteButton } from "@/components/DeleteButton";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import type { ProductRow, ProductStatus } from "@/lib/types";

const STATUS_LABEL: Record<ProductStatus, string> = {
  disponible: "Disponible",
  reservado: "Reservado",
  vendido: "Vendido",
};

export default async function AdminPage() {
  const supabase = await createClient();

  const [{ data: seller }, { data }] = await Promise.all([
    supabase.from("sellers").select("name").single(),
    supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  const products = (data ?? []) as ProductRow[];

  const available = products.filter((p) => p.status === "disponible").length;

  const reserved = products.filter((p) => p.status === "reservado").length;

  const sold = products.filter((p) => p.status === "vendido").length;

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      {/* Header */}
      <header className="space-y-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="mb-7 inline-block font-display text-lg font-semibold tracking-[-0.045em] text-primary transition-colors hover:text-[#d96845]"
            >
              Se vende x mudanza<span className="text-[#d96845]">.</span>
            </Link>

            <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d96845] sm:text-xs">
              <span className="size-1.5 rounded-full bg-[#d96845]" />
              PANEL DE ADMINISTRACIÓN
            </p>

            <h1 className="font-display text-4xl font-semibold tracking-[-0.055em] text-primary sm:text-5xl">
              ¡Hola, {seller?.name ?? ""}!
              <span className="text-[#d96845]">.</span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#79716a]">
              Desde acá podés administrar tus productos y mantener actualizado
              el catálogo.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-45">
            {/* <Button
              render={<Link href="/admin/nuevo" />}
              className="group h-12 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-none hover:bg-destructive"
            >
              + Nuevo producto
            </Button> */}
            <Button
              nativeButton={false}
              render={<Link href="/admin/nuevo" />}
              className="group h-12 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-none hover:bg-transparent hover:text-accent hover:ring-1 hover:ring-accent  "
            >
              + Nuevo producto
            </Button>

            <form action={logout}>
              <Button
                type="submit"
                variant="outline"
                className="h-11 w-full cursor-pointer rounded-full border-[#dfd2c1] bg-white/60 px-5 text-sm font-semibold text-[#79716a] shadow-none hover:border-primary hover:bg-white hover:text-primary"
              >
                Cerrar sesión
              </Button>
            </form>
          </div>
        </div>

        {/* Resumen */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="col-span-2 flex flex-col justify-between rounded-2xl bg-primary p-5 text-white sm:col-span-1 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/65">
              Total
            </p>

            <div className="mt-4">
              <p className="font-display text-4xl font-semibold tracking-tight">
                {products.length}
              </p>

              <p className="mt-1 text-xs text-white/65">Artículos cargados</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e6dccd] bg-white/70 p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#79716a]">
              Disponibles
            </p>

            <p className="mt-4 font-display text-3xl font-semibold text-primary sm:text-4xl">
              {available}
            </p>

            <p className="mt-1 text-xs text-[#79716a]">Para consultar</p>
          </div>

          <div className="rounded-2xl border border-[#e6dccd] bg-white/70 p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#79716a]">
              Reservados
            </p>

            <p className="mt-4 font-display text-3xl font-semibold text-primary sm:text-4xl">
              {reserved}
            </p>

            <p className="mt-1 text-xs text-[#79716a]">En espera</p>
          </div>

          <div className="rounded-2xl border border-[#e6dccd] bg-white/70 p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#79716a]">
              Vendidos
            </p>

            <p className="mt-4 font-display text-3xl font-semibold text-primary sm:text-4xl">
              {sold}
            </p>

            <p className="mt-1 text-xs text-[#79716a]">Ya encontraron hogar</p>
          </div>
        </section>

        <div className="flex items-center gap-3 border-b border-[#e6dccd] pb-7">
          <span className="text-lg">✨</span>

          <p className="text-xs leading-relaxed text-[#79716a]">
            Los cambios que hagas acá se reflejan en el catálogo público.
          </p>
        </div>
      </header>

      {/* Productos */}
      <section className="mt-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#d96845]">
              TU INVENTARIO
            </p>

            <h2 className="font-display text-3xl font-semibold tracking-tighter text-primary sm:text-4xl">
              Tus productos<span className="text-[#d96845]">.</span>
            </h2>

            <p className="mt-2 text-sm text-[#79716a]">
              Editá la información o actualizá su disponibilidad.
            </p>
          </div>

          <p className="text-xs font-medium text-[#79716a]">
            {products.length} {products.length === 1 ? "producto" : "productos"}
          </p>
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dfd2c1] bg-white/60 px-6 py-16 text-center">
            <span className="text-4xl">📦</span>

            <h3 className="mt-5 font-display text-2xl font-semibold text-primary">
              Todavía no hay productos
            </h3>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#79716a]">
              Cuando cargues tu primer producto, va a aparecer acá para que
              puedas administrarlo.
            </p>

            {/* <Button
              render={<Link href="/admin/nuevo" />}
              className="mt-7 h-11 rounded-full bg-primary px-6 text-white shadow-none hover:bg-[#354f6d]"
            >
              Cargar primer producto
            </Button> */}
            <Button
              nativeButton={false}
              render={<Link href="/admin/nuevo" />}
              className="mt-7 h-11 rounded-full bg-primary px-6 text-white shadow-none hover:bg-[#354f6d]"
            >
              Cargar primer producto
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-[#e6dccd] border-y border-[#e6dccd]">
            {products.map((p) => (
              <li
                key={p.id}
                className="py-5 transition-colors hover:bg-white/30 sm:py-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  {/* Imagen */}
                  <div className="relative aspect-5/4 w-full shrink-0 overflow-hidden rounded-xl bg-[#eee7dc] sm:aspect-square sm:size-24">
                    {p.images[0] && (
                      <Image
                        src={p.images[0]}
                        alt={p.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 96px"
                        className="object-cover"
                      />
                    )}
                  </div>

                  {/* Información */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="min-w-0 flex-1 font-display text-lg font-semibold tracking-tight text-primary">
                        {p.title}
                      </h3>

                      <StatusBadge status={p.status} />
                    </div>

                    <p className="mt-2 text-base font-semibold text-primary">
                      {formatPrice(p.price)}
                    </p>

                    {/* Acciones */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(Object.keys(STATUS_LABEL) as ProductStatus[])
                        .filter((s) => s !== p.status)
                        .map((s) => (
                          <form key={s} action={setStatus}>
                            <input type="hidden" name="id" value={p.id} />
                            <input type="hidden" name="status" value={s} />

                            <Button
                              type="submit"
                              variant="outline"
                              size="sm"
                              className="h-9 rounded-full border-[#dfd2c1] bg-white/60 px-3 text-xs font-medium text-[#79716a] shadow-none hover:border-[#d96845] hover:bg-white hover:text-[#d96845]"
                            >
                              Marcar {STATUS_LABEL[s].toLowerCase()}
                            </Button>
                          </form>
                        ))}

                      {/* <Button
                        render={<Link href={`/admin/editar/${p.id}`} />}
                        variant="outline"
                        size="sm"
                        className="h-9 rounded-full border-primary bg-accent px-4 text-xs font-semibold text-white shadow-none hover:bg-destructive hover:text-white"
                      >
                        Editar
                      </Button> */}
                      <Button
                        nativeButton={false}
                        render={<Link href={`/admin/editar/${p.id}`} />}
                        variant="outline"
                        size="sm"
                        className="h-9 rounded-full border-ring bg-accent px-4 text-xs font-semibold text-white shadow-none hover:bg-transparent hover:text-ring"
                      >
                        Editar
                      </Button>

                      <form action={deleteProduct}>
                        <input type="hidden" name="id" value={p.id} />
                        <DeleteButton />
                      </form>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
