import Image from "next/image";
import Link from "next/link";
import { sitio } from "@/lib/sitio";

const enlaces = [
  { href: "/menu", texto: "Menú" },
  { href: "/club", texto: "Club" },
  { href: "/puntos", texto: "Mis puntos" },
  { href: "/visitanos", texto: "Visítanos" },
];

export function Cabecera() {
  return (
    <header className="bg-crema/85 border-arena sticky top-0 z-40 border-b backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" aria-label={`${sitio.nombre}, inicio`}>
          <Image
            src="/logo.png"
            alt={sitio.nombre}
            width={919}
            height={367}
            priority
            className="h-10 w-auto"
          />
        </Link>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
          {enlaces.map((e) => (
            <li key={e.href}>
              <Link href={e.href} className="hover:text-tostado transition">
                {e.texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function Pie() {
  return (
    <footer className="bg-cafe text-crema/80 mt-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Image
            src="/logo-blanco.png"
            alt={sitio.nombre}
            width={919}
            height={367}
            className="h-12 w-auto"
          />
          <p className="mt-2 text-sm">{sitio.lema}</p>
        </div>
        <div className="text-sm">
          <p className="text-crema font-medium">Horarios</p>
          <ul className="mt-2 grid gap-1">
            {sitio.horarios.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="text-crema font-medium">Encuéntranos</p>
          <p className="mt-2">{sitio.direccion}</p>
          <p>{sitio.referencia}</p>
          <div className="mt-3 flex gap-4">
            <a
              href={sitio.instagram}
              className="hover:text-crema underline-offset-4 hover:underline"
            >
              Instagram
            </a>
            <a
              href={sitio.facebook}
              className="hover:text-crema underline-offset-4 hover:underline"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
      <p className="border-crema/10 border-t py-4 text-center text-xs">
        © {new Date().getFullYear()} {sitio.nombre}
      </p>
    </footer>
  );
}
