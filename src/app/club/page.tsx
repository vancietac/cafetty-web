import type { Metadata } from "next";
import Link from "next/link";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { productosClub } from "@/lib/puntos";
import { fotos, sitio } from "@/lib/sitio";

// Se regenera cada 5 minutos con la lista de productos del club (aunque un intento falle).
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Club de clientes",
  description: `Acumula puntos por cada bebida producida en Cafetty en ${sitio.nombre} y canjéalos por productos.`,
};

const pasos = [
  [
    "Únete gratis",
    "Pídelo en caja: eliges tu identificador y nos das tu nombre y apellido. Listo en un minuto.",
  ],
  [
    "Acumula puntos",
    "Da tu identificador al pedir. Cada producto del club suma sus puntos cuando pagas.",
  ],
  ["Canjea productos", "Usa tus puntos para llevarte una bebida, sin pagar."],
];

const preguntas = [
  ["¿Cuesta algo?", "No. Unirte al club es gratis."],
  [
    "¿Cómo veo mis puntos?",
    "En la página Mis puntos, con tu identificador y tu primer apellido, o preguntando en caja.",
  ],
  [
    "¿Puedo canjear en cualquier compra?",
    "Sí, siempre que tengas los puntos suficientes para el producto completo.",
  ],
];

const puntos = (v: number | null) =>
  v === null
    ? "—"
    : new Intl.NumberFormat("es-BO", { maximumFractionDigits: 1 }).format(v);

export default async function PaginaClub() {
  const productos = await productosClub();
  const categorias = [...new Set((productos ?? []).map((p) => p.categoria))];
  return (
    <>
      <EncabezadoPagina
        titulo="Club de clientes"
        texto="Cada compra de una bebida hecha en Cafetty suma. Tu próximo café o infusión puede ir por nuestra cuenta."
        foto={fotos.club}
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <ol className="grid gap-6 md:grid-cols-3">
          {pasos.map(([t, d], i) => (
            <li key={t} className="rounded-3xl bg-white p-8 shadow-sm">
              <span className="bg-cafe text-crema grid size-12 place-items-center rounded-full font-serif text-xl">
                {i + 1}
              </span>
              <p className="mt-5 font-serif text-2xl font-semibold">{t}</p>
              <p className="text-cafe/70 mt-2">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link
            href="/puntos"
            className="bg-cafe text-crema hover:bg-tostado inline-block rounded-full px-8 py-3 font-semibold transition"
          >
            Ver mis puntos
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="font-serif text-3xl font-semibold">
          Puntos por producto
        </h2>
        <p className="text-cafe/70 mt-2">
          Cuántos puntos sumas con cada producto y cuántos necesitas para
          llevártelo gratis.
        </p>
        {productos === null ? (
          <p className="text-cafe/70 mt-6 rounded-2xl bg-white p-5 shadow-sm">
            Por ahora no podemos mostrar la lista. Pregunta en caja.
          </p>
        ) : productos.length === 0 ? (
          <p className="text-cafe/70 mt-6 rounded-2xl bg-white p-5 shadow-sm">
            Pronto publicaremos los productos del club.
          </p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-cafe text-crema text-sm">
                <tr>
                  <th className="px-5 py-3 font-semibold">Producto</th>
                  <th className="px-5 py-3 text-right font-semibold">
                    Puntos por compra
                  </th>
                  <th className="px-5 py-3 text-right font-semibold">
                    Puntos para canjear
                  </th>
                </tr>
              </thead>
              {categorias.map((cat) => (
                <tbody key={cat} className="divide-arena divide-y">
                  <tr className="bg-arena/50">
                    <th
                      colSpan={3}
                      className="text-tostado px-5 py-2 text-sm font-semibold"
                    >
                      {cat}
                    </th>
                  </tr>
                  {productos
                    .filter((p) => p.categoria === cat)
                    .map((p) => (
                      <tr key={p.producto}>
                        <td className="px-5 py-3">{p.producto}</td>
                        <td className="px-5 py-3 text-right font-serif tabular-nums">
                          {puntos(p.puntos)}
                        </td>
                        <td className="text-tostado px-5 py-3 text-right font-serif font-semibold tabular-nums">
                          {puntos(p.canje)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              ))}
            </table>
          </div>
        )}
      </section>
      <section className="mx-auto max-w-3xl px-4">
        <h2 className="font-serif text-3xl font-semibold">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 grid gap-3">
          {preguntas.map(([p, r]) => (
            <details
              key={p}
              className="group rounded-2xl bg-white p-5 shadow-sm"
            >
              <summary className="cursor-pointer list-none font-semibold">
                {p}{" "}
                <span className="text-tostado float-right transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="text-cafe/70 mt-3">{r}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
