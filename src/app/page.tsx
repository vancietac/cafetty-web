import Image from "next/image";
import Link from "next/link";
import { AbiertoAhora } from "@/components/abierto-ahora";
import { IconoWhatsapp } from "@/components/boton-whatsapp";
import {
  destacados,
  diferenciales,
  enlaceWhatsapp,
  fotos,
  resenas,
  sitio,
} from "@/lib/sitio";

export default function Inicio() {
  return (
    <>
      {/* Portada */}
      <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden">
        <Image
          src={fotos.portada}
          alt="Amigos brindando con café"
          fill
          priority
          className="-z-10 object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-16 text-white sm:pb-24">
          <AbiertoAhora className="mb-5" />
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] font-semibold sm:text-7xl">
            {sitio.lema}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            {sitio.descripcion}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={enlaceWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white shadow-lg transition hover:brightness-105"
            >
              <IconoWhatsapp className="size-5" /> Pide por WhatsApp
            </a>
            <Link
              href="/menu"
              className="rounded-full bg-white/15 px-6 py-3 font-semibold text-white ring-1 ring-white/40 backdrop-blur transition hover:bg-white/25"
            >
              Ver el menú
            </Link>
          </div>
        </div>
      </section>

      {/* Diferenciales */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <Image
            src={fotos.proceso}
            alt="Café filtrado preparado a mano"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div>
          <p className="text-tostado text-sm font-semibold tracking-widest uppercase">
            Por qué {sitio.nombre}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Cada taza, al momento y con cariño.
          </h2>
          <ul className="mt-8 grid gap-6">
            {diferenciales.map((d, i) => (
              <li key={d.titulo} className="flex gap-4">
                <span className="bg-arena text-tostado grid size-10 shrink-0 place-items-center rounded-full font-serif text-lg">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{d.titulo}</p>
                  <p className="text-cafe/70">{d.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lo más pedido */}
      <section className="bg-arena/60 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">
              Lo más pedido
            </h2>
            <Link
              href="/menu"
              className="text-tostado font-semibold underline-offset-4 hover:underline"
            >
              Ver todo el menú →
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destacados.map((p) => (
              <li
                key={p.nombre}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={p.foto!}
                    alt={p.nombre}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="flex items-start justify-between gap-2 p-5">
                  <div>
                    <p className="font-semibold">{p.nombre}</p>
                    <p className="text-cafe/60 text-sm">{p.detalle}</p>
                  </div>
                  <p className="text-tostado font-serif text-lg font-semibold whitespace-nowrap">
                    {sitio.moneda} {p.precio}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Club */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="bg-cafe text-crema relative grid overflow-hidden rounded-3xl md:grid-cols-2">
          <div className="p-10 sm:p-14">
            <p className="text-caramelo text-sm font-semibold tracking-widest uppercase">
              Club de clientes
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
              Cada bebida que compras suma. Tu próximo café o infusión va por
              nuestra cuenta.
            </h2>
            <p className="text-crema/75 mt-5">
              Únete gratis en caja, acumula puntos por tus compras y canjéalos
              por productos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/club"
                className="bg-caramelo text-cafe rounded-full px-6 py-3 font-semibold transition hover:brightness-110"
              >
                Cómo funciona
              </Link>
              <Link
                href="/puntos"
                className="ring-crema/40 hover:bg-crema/10 rounded-full px-6 py-3 font-semibold ring-1 transition"
              >
                Ver mis puntos
              </Link>
            </div>
          </div>
          <div className="relative min-h-72">
            <Image
              src={fotos.club}
              alt="Tazas de café con latte art"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* El local */}
      <section className="mx-auto max-w-6xl px-4">
        <h2 className="font-serif text-4xl font-semibold sm:text-5xl">
          Un lugar para quedarte
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {fotos.local.map((f) => (
            <div
              key={f}
              className="relative aspect-[3/4] overflow-hidden rounded-3xl"
            >
              <Image
                src={f}
                alt="Nuestro local"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Reseñas */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center font-serif text-4xl font-semibold sm:text-5xl">
          Lo que dicen de nosotros
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {resenas.map((r) => (
            <li key={r.autor} className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-caramelo text-lg" aria-label="5 estrellas">
                ★★★★★
              </p>
              <p className="mt-3 font-serif text-xl leading-snug">
                “{r.texto}”
              </p>
              <p className="text-cafe/60 mt-4 text-sm font-medium">
                — {r.autor}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Llamado final */}
      <section className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="font-serif text-4xl font-semibold">
          Te esperamos en {sitio.ciudad}
        </h2>
        <p className="text-cafe/70 mt-3">{sitio.direccion}</p>
        <p className="text-cafe/60 text-sm">{sitio.referencia}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/visitanos"
            className="bg-cafe text-crema rounded-full px-6 py-3 font-semibold transition hover:bg-tostado"
          >
            Cómo llegar
          </Link>
          <a
            href={enlaceWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="ring-cafe/30 rounded-full px-6 py-3 font-semibold ring-1 transition hover:bg-arena"
          >
            Escríbenos
          </a>
        </div>
      </section>
    </>
  );
}
