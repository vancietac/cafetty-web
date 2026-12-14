/**
 * Contenido del sitio. TODO DE RELLENO: reemplazar datos, textos, fotos y reseñas por los reales.
 * Fotos de relleno: Unsplash (licencia libre). Las propias van en /public/fotos.
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const sitio = {
  nombre: "Caffetty",
  lema: "Porque vos lo merecés, el mejor café al mejor precio.",
  descripcion:
    "Notas de café que despertarán tus sentidos y repostería que te sorprenderá. Caffetty es tu pausa para recargar energías.",
  ciudad: "Santa Cruz",
  direccion: "Calle Santa Bárbara entre Seoane y Cuéllar",
  referencia: "A media cuadra del Hospital San Juan de Dios",
  // Coordenadas del local (frente a la cafetería, a mitad de cuadra).
  mapa: "-17.779702,-63.186119",
  zonaHoraria: "America/La_Paz",
  // Día de la semana (0 = domingo) → [abre, cierra] en horas decimales.
  horario: {
    0: [9, 14],
    1: [7.5, 20],
    2: [7.5, 20],
    3: [7.5, 20],
    4: [7.5, 20],
    5: [7.5, 20],
    6: [8.5, 20],
  } as Record<number, [number, number]>,
  horarios: [
    "Lunes a viernes · 7:30 – 20:00",
    "Sábados · 8:30 – 20:00",
    "Domingos · 9:00 – 14:00",
  ],
  whatsapp: "59170000000",
  mensajeWhatsapp: "¡Hola Caffetty! Quiero hacer un pedido.",
  instagram: "https://instagram.com/",
  tiktok: "https://tiktok.com/",
  moneda: "Bs",
};

export const fotos = {
  portada: u("1495474472287-4d71bcdd2085"),
  local: [
    u("1453614512568-c4024d13c247", 900),
    u("1554118811-1e0d58224f24", 900),
    u("1600093463592-8e36ae95ef56", 900),
    u("1521017432531-fbd92d768814", 900),
  ],
  granos: u("1447933601403-0c6688de566e", 1200),
  proceso: u("1442512595331-e89e73853f31", 1200),
  barra: u("1511920170033-f8396924c348", 1200),
  club: u("1509042239860-f550ce710b93", 1200),
};

export const diferenciales = [
  {
    titulo: "Granos de los Yungas",
    texto:
      "Café 100% boliviano, de pequeños productores, tostado en lotes pequeños.",
  },
  {
    titulo: "Repostería casera",
    texto: "Croissants, brownies y panqueques que horneamos cada mañana.",
  },
  {
    titulo: "Un lugar para quedarte",
    texto: "Wifi rápido, enchufes y mesas cómodas para trabajar o conversar.",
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
    precio: 16,
    detalle: "Cremoso, con latte art",
    foto: u("1572442388796-11668a67e53d", 800),
  },
  {
    nombre: "Cold brew",
    precio: 18,
    detalle: "Infusionado 18 horas",
    foto: u("1461023058943-07fcbe16d735", 800),
  },
  {
    nombre: "Croissant de mantequilla",
    precio: 12,
    detalle: "Recién horneado",
    foto: u("1555507036-ab1f4038808a", 800),
  },
  {
    nombre: "Brownie con fudge",
    precio: 10,
    detalle: "Intenso y húmedo",
    foto: u("1606313564200-e75d5e30476c", 800),
  },
];

export const menu: {
  categoria: string;
  foto: string;
  productos: Producto[];
}[] = [
  {
    categoria: "Cafés",
    foto: u("1541167760496-1628856ab772", 900),
    productos: [
      { nombre: "Espresso", precio: 10 },
      { nombre: "Americano", precio: 12 },
      {
        nombre: "Capuchino",
        precio: 16,
        detalle: "Espresso, leche vaporizada y espuma",
      },
      { nombre: "Latte", precio: 17, detalle: "Suave, con más leche" },
      {
        nombre: "Filtrado V60",
        precio: 18,
        detalle: "Método manual, notas del grano",
      },
    ],
  },
  {
    categoria: "Bebidas frías",
    foto: u("1517701604599-bb29b565090c", 900),
    productos: [
      { nombre: "Cold brew", precio: 18 },
      { nombre: "Latte helado", precio: 18 },
      { nombre: "Limonada de menta", precio: 12 },
    ],
  },
  {
    categoria: "Para acompañar",
    foto: u("1528207776546-365bb710ee93", 900),
    productos: [
      { nombre: "Croissant de mantequilla", precio: 12 },
      { nombre: "Brownie con fudge", precio: 10 },
      { nombre: "Panqueques con frutas", precio: 22 },
      { nombre: "Sándwich de pollo", precio: 25 },
    ],
  },
];

/** Reseñas de RELLENO: reemplazar por reales (con permiso del cliente). */
export const resenas = [
  {
    texto: "El mejor capuchino de Santa Cruz. Volvemos cada semana.",
    autor: "Mariana",
  },
  {
    texto:
      "Lugar tranquilo para trabajar, buen wifi y el cold brew es buenísimo.",
    autor: "Diego",
  },
  {
    texto: "Los croissants salen calientitos en la mañana. Atención de diez.",
    autor: "Carla",
  },
];

export const enlaceWhatsapp = () =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(sitio.mensajeWhatsapp)}`;
