/**
 * Contenido del sitio. TODO DE RELLENO: reemplazar datos, textos, fotos y reseñas por los reales.
 * Fotos de relleno: Unsplash (licencia libre). Las propias van en /public/fotos.
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const sitio = {
  nombre: "Cafetty",
  lema: "Date el gusto, probá el mejor café al mejor precio",
  descripcion:
    "Despertá tus sentidos con nuestros sabores y notas de café, disfrutá de una cuidadosa selección de repostería",
  ciudad: "Santa Cruz",
  direccion: "Calle Santa Bárbara entre Seoane y Cuéllar",
  referencia: "A media cuadra del Hospital San Juan de Dios",
  // Coordenadas del local (frente a la cafetería, a mitad de cuadra).
  mapa: "-17.779702,-63.186119",
  zonaHoraria: "America/La_Paz",
  // Día de la semana (0 = domingo) → [abre, cierra] en horas decimales. Sin día = cerrado.
  horario: {
    1: [6.5, 19.5],
    2: [6.5, 19.5],
    3: [6.5, 19.5],
    4: [6.5, 19.5],
    5: [6.5, 19.5],
    6: [7, 13],
  } as Record<number, [number, number]>,
  horarios: ["Lunes a viernes · 6:30 – 19:30", "Sábados · 7:00 – 13:00"],
  whatsapp: "59162808814",
  mensajeWhatsapp: "¡Hola Cafetty! Quiero hacer un pedido.",
  instagram: "https://instagram.com/cafetty.bo/",
  facebook: "https://www.facebook.com/profile.php?id=61594939083737",
  moneda: "Bs",
};

export const fotos = {
  portada: u("1495474472287-4d71bcdd2085"),
  local: [
    "/fotos/local-barra.jpg",
    "/fotos/local-asientos.jpg",
    "/fotos/local-interior-3.jpg",
    "/fotos/local-salon.jpg",
  ],
  granos: u("1447933601403-0c6688de566e", 1200),
  proceso: u("1442512595331-e89e73853f31", 1200),
  barra: u("1511920170033-f8396924c348", 1200),
  club: u("1509042239860-f550ce710b93", 1200),
};

export const diferenciales = [
  {
    titulo: "Granos de calidad",
    texto:
      "Los mejores granos de café nacional, con una puntuación superior a 80 puntos.",
  },
  {
    titulo: "Repostería seleccionada",
    texto:
      "Empanadas, facturas, bombitas, croissants, brownies, muffins, sándwiches y galletas.",
  },
  {
    titulo: "Tu pausa aquí",
    texto:
      "Música agradable, aire acondicionado, enchufes y asientos cómodos para conversar.",
  },
];

export type Producto = {
  nombre: string;
  precio: number;
  detalle?: string;
  foto?: string;
};

export const destacados: Producto[] = [
  {
    nombre: "Capuchino",
    precio: 12,
    detalle: "Cremoso, con latte art",
    foto: "/fotos/capuchino.jpg",
  },
  {
    nombre: "Americano",
    precio: 12,
    detalle: "Intensidad del Catuai rojo",
    foto: "/fotos/americano.jpg",
  },
  {
    nombre: "Latte frío",
    precio: 15,
    detalle: "Siempre refrescante",
    foto: "/fotos/latte-frio.jpg",
  },
  {
    nombre: "Empanadas integrales",
    precio: 10,
    detalle: "Saludablemente sabrosas",
    foto: "/fotos/ricota-guayaba-papel.jpg",
  },
];

export const menu: {
  categoria: string;
  foto: string;
  /** Si hay varias fotos, se muestran en un carrusel (en este orden) en lugar de `foto`. */
  fotos?: string[];
  productos: Producto[];
}[] = [
  {
    categoria: "Bebidas calientes",
    foto: u("1541167760496-1628856ab772", 900),
    fotos: [
      "/fotos/capuchino.jpg",
      "/fotos/americano.jpg",
      "/fotos/matcha-caliente.jpg",
    ],
    productos: [
      { nombre: "Espresso", precio: 10 },
      { nombre: "Americano", precio: 12 },
      {
        nombre: "Capuchino",
        precio: 12,
        detalle: "Espresso, leche vaporizada y espuma",
      },
      { nombre: "Latte", precio: 12, detalle: "Suave, con más leche" },
      { nombre: "Matcha", precio: 12 },
      { nombre: "Matcha Blue", precio: 12 },
      { nombre: "Chai latte", precio: 12 },
      { nombre: "Frutos rojos", precio: 12 },
    ],
  },
  {
    categoria: "Bebidas frías",
    foto: "/fotos/bebidas-frias.jpg",
    fotos: [
      "/fotos/bebidas-frias.jpg",
      "/fotos/latte-frio.jpg",
      "/fotos/matcha-frio.jpg",
    ],
    productos: [
      { nombre: "Americano frío", precio: 15 },
      { nombre: "Latte frío", precio: 15 },
      { nombre: "Matcha frío", precio: 15 },
      { nombre: "Matcha Blue frío", precio: 15 },
      { nombre: "Chai latte frío", precio: 15 },
      { nombre: "Frutos rojos", precio: 15 },
      { nombre: "Adicional de esencias", precio: 3 },
    ],
  },
  {
    categoria: "Para acompañar",
    foto: "/fotos/acompanar.jpg",
    fotos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/fotos/acompanar-${n}.jpg`),
    productos: [
      { nombre: "Empanadas integrales (variedad)", precio: 10 },
      { nombre: "Croissants (variedad)", precio: 9 },
      { nombre: "Muffins (variedad)", precio: 12 },
      { nombre: "Brownies", precio: 8 },
      { nombre: "Galletas NY", precio: 10 },
      { nombre: "Galletas Chips", precio: 8 },
      { nombre: "Rollitos Royal", precio: 8 },
      { nombre: "Facturas", precio: 8 },
      { nombre: "Bombitas", precio: 10 },
      { nombre: "Sandwich de pernil", precio: 15 },
    ],
  },
];

/**
 * "Por qué venir" (portada): lo que ofrece el café, en su propia voz. No son reseñas: si más
 * adelante hay reseñas de clientes reales (con su permiso), irían en otra sección.
 */
export const razones = [
  {
    titulo: "Un lugar para compartir",
    texto:
      "Vení con tus amigos, compañeros de trabajo o estudio: tendrás un lugar acogedor, climatizado, con buena música y muchas cosas más.",
  },
  {
    titulo: "Buen café y más...",
    texto:
      "Amamos el café, pero también preparamos otras bebidas calientes y frias, como ser: Matchas, Chai y Frutos del bosque.",
  },
  {
    titulo: "Nuestra repostería",
    texto:
      "Encontrarás una variedad cuidadosamente seleccionada en sabores dulces y salados",
  },
];

export const enlaceWhatsapp = () =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(sitio.mensajeWhatsapp)}`;

/** Resumen de puntos del club (página Club): puntos por compra y puntos para canjear. */
export const puntosClub: { grupo: string; puntos: number; canje: number }[] = [
  { grupo: "Espresso simple", puntos: 0.8, canje: 8 },
  { grupo: "Bebidas calientes", puntos: 1, canje: 10 },
  { grupo: "Bebidas calientes más esencia", puntos: 1.2, canje: 12 },
  { grupo: "Bebidas frías", puntos: 1.2, canje: 12 },
  { grupo: "Bebidas frías más esencia", puntos: 1.4, canje: 14 },
];
