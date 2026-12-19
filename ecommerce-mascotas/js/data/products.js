// Catálogo demo — Fernwild (Contemporary Pet Lifestyle)
// Datos ficticios para frontend estático; sin backend real.

export const CATEGORIES = [
  { id: "alimentos", name: "Alimentos", cover: "assets/img/producto-alimento-bowl.jpg" },
  { id: "juguetes", name: "Juguetes", cover: "assets/img/producto-juguete-pelota.jpg" },
  { id: "accesorios", name: "Accesorios", cover: "assets/img/producto-accesorio-calle.jpg" },
  { id: "camas", name: "Camas y descanso", cover: "assets/img/producto-cama-sofa.jpg" },
  { id: "higiene", name: "Higiene y cuidado", cover: "assets/img/producto-higiene-cepillado.jpg" },
  { id: "gatos", name: "Productos para gatos", cover: "assets/img/producto-gato-casa.jpg" }
];

const V_FORMATO = {
  label: "Formato",
  options: [
    { id: "15", label: "1,5 kg", delta: 0 },
    { id: "40", label: "4 kg", delta: 16.5 },
    { id: "80", label: "8 kg", delta: 29 }
  ]
};
const V_TALLA = {
  label: "Talla",
  options: [
    { id: "s", label: "S", delta: 0 },
    { id: "m", label: "M", delta: 3 },
    { id: "l", label: "L", delta: 5 }
  ]
};
const V_TALLA_CAMA = {
  label: "Talla",
  options: [
    { id: "s", label: "S · 50 cm", delta: 0 },
    { id: "m", label: "M · 70 cm", delta: 14 },
    { id: "l", label: "L · 90 cm", delta: 26 }
  ]
};

export const PRODUCTS = [
  // — Alimentos —
  {
    id: "p01", slug: "menzita-seca-pollo-arroz", name: "Menzita Seca Pollo & Arroz",
    category: "alimentos", price: 24.9, oldPrice: null, rating: 4.8, reviews: 214,
    badge: "Top ventas", img: "assets/img/producto-alimento-bowl.jpg",
    tags: ["perro", "croquetas", "pollo", "adulto"],
    description: "Receta completa para perros adultos con pollo de corral y arroz integral. Sin conservantes artificiales, con arándanos y semillas de calabaza para el cuidado natural.",
    variants: V_FORMATO
  },
  {
    id: "p02", slug: "menzita-humedo-cordero", name: "Menzita Húmeda de Cordero",
    category: "alimentos", price: 18.5, oldPrice: null, rating: 4.6, reviews: 132,
    badge: null, img: "assets/img/producto-alimento-comida.jpg",
    tags: ["perro", "humedo", "cordero"],
    description: "Alimento húmedo de cordero criado en praderas atlánticas, cocido a baja temperatura. Textura tierna, apto para cachorros y perros seniors.",
    variants: {
      label: "Sabor",
      options: [
        { id: "pollo", label: "Pollo", delta: 0 },
        { id: "cordero", label: "Cordero", delta: 0 },
        { id: "salmon", label: "Salmón", delta: 1.2 }
      ]
    }
  },
  {
    id: "p03", slug: "food-topper-caldo-huesos", name: "Food Topper — Caldo de Huesos",
    category: "alimentos", price: 12.9, oldPrice: null, rating: 4.7, reviews: 89,
    badge: "Nuevo", img: "assets/img/producto-alimento-perro-comiendo.jpg",
    tags: ["perro", "topper", "caldo"],
    description: "Caldo de huesos reducido en 12 horas, sin sal añadida. Se vierte sobre la comida seca para hidratar y enriquecer el plato.",
    variants: {
      label: "Formato",
      options: [
        { id: "250", label: "250 ml", delta: 0 },
        { id: "500", label: "500 ml", delta: 5.5 }
      ]
    }
  },
  {
    id: "p04", slug: "premios-boniato-docena", name: "Premios de Boniato — Docena",
    category: "alimentos", price: 9.6, oldPrice: null, rating: 4.5, reviews: 301,
    badge: null, img: "assets/img/producto-alimento-premio-mano.jpg",
    tags: ["perro", "premios", "snack"],
    description: "Snacks horneados de boniato y avena, deshidratados lentamente. 12 premios de 15 g, ideados para adiestramiento positivo.",
    variants: null
  },
  {
    id: "p05", slug: "galletas-espelta-frasco", name: "Galletas de Espelta en Frasco",
    category: "alimentos", price: 11.4, oldPrice: null, rating: 4.9, reviews: 76,
    badge: "Edición limitada", img: "assets/img/producto-alimento-frasco.jpg",
    tags: ["perro", "galletas", "espelta"],
    description: "Galletas artesanas de espelta y miel de romero en frasco de cristal reutilizable. Lote de temporada, 180 g.",
    variants: null
  },

  // — Juguetes —
  {
    id: "p06", slug: "peluche-zorro-lino", name: "Peluche Zorro de Lino",
    category: "juguetes", price: 16.9, oldPrice: null, rating: 4.8, reviews: 154,
    badge: null, img: "assets/img/producto-juguete-peluche.jpg",
    tags: ["perro", "gato", "peluche"],
    description: "Peluche cosido a mano en lino teñido con plantas. Relleno reciclado de fibra PET, sin partes pequeñas desprendibles.",
    variants: null
  },
  {
    id: "p07", slug: "set-denticion-seis-piezas", name: "Set de Dentición — 6 Piezas",
    category: "juguetes", price: 13.5, oldPrice: null, rating: 4.4, reviews: 98,
    badge: null, img: "assets/img/producto-juguete-colores.jpg",
    tags: ["cachorro", "dientes", "juego"],
    description: "Seis juguetes de texturas progresivas para la dentición de cachorros y el juego dental de adultos. Caucho sin BPA.",
    variants: {
      label: "Talla",
      options: [
        { id: "s", label: "S · cachorro", delta: 0 },
        { id: "m", label: "M · adulto", delta: 2 }
      ]
    }
  },
  {
    id: "p08", slug: "pelota-rebote-caucho", name: "Pelota de Rebote — Caucho Natural",
    category: "juguetes", price: 12.2, oldPrice: null, rating: 4.6, reviews: 210,
    badge: null, img: "assets/img/producto-juguete-pelota.jpg",
    tags: ["perro", "pelota", "parque"],
    description: "Pelota elástica de caucho natural procedente de bosques certificados. Flota, rebota de forma imprevisible y resiste mordiscos firmes.",
    variants: null
  },
  {
    id: "p09", slug: "cuerda-trenzada-algodon", name: "Cuerda Trenzada de Algodón Orgánico",
    category: "juguetes", price: 10.8, oldPrice: null, rating: 4.3, reviews: 67,
    badge: null, img: "assets/img/producto-juguete-mordida.jpg",
    tags: ["perro", "cuerda", "tirar"],
    description: "Cuerda trenzada de algodón orgánico para jugar a tirar y limpiar el pelaje. Nudo central reforzado para juegos de tracción.",
    variants: null
  },

  // — Accesorios —
  {
    id: "p10", slug: "collar-cuero-vegetal", name: "Collar Ajustable — Cuero Vegetal",
    category: "accesorios", price: 29.9, oldPrice: null, rating: 4.9, reviews: 188,
    badge: null, img: "assets/img/producto-accesorio-cachorro.jpg",
    tags: ["paseo", "collar", "cuero"],
    description: "Collar curtido al vegetal con hebilla de latón macizo. Adquirirá pátina propia; ajuste a 3 cm del cuello para no presionar la tráquea.",
    variants: V_TALLA
  },
  {
    id: "p11", slug: "arnes-passepartout", name: "Arnés Passepartout",
    category: "accesorios", price: 34.5, oldPrice: null, rating: 4.7, reviews: 143,
    badge: null, img: "assets/img/producto-accesorio-arnes.jpg",
    tags: ["paseo", "arnes"],
    description: "Arnés de paseo en Y con pecho acolchado y reflectados ocultos. Distribuye la tracción sin ejercer presión sobre la garganta.",
    variants: V_TALLA
  },
  {
    id: "p12", slug: "correa-urbanita-3m", name: "Correa Urbanita 3 m",
    category: "accesorios", price: 22.4, oldPrice: null, rating: 4.5, reviews: 121,
    badge: null, img: "assets/img/producto-accesorio-calle.jpg",
    tags: ["paseo", "correa"],
    description: "Correa larga de 3 metros de nylon reciclado, con mango acolchado y gancho de latón. Ideal para parques y adiestramiento a distancia.",
    variants: {
      label: "Color",
      options: [
        { id: "bosque", label: "Verde bosque", delta: 0 },
        { id: "tierra", label: "Terracota", delta: 0 }
      ]
    }
  },
  {
    id: "p13", slug: "kit-paseo-collar-correa", name: "Kit de Paseo — Collar + Correa",
    category: "accesorios", price: 46.9, oldPrice: 54.9, rating: 4.8, reviews: 95,
    badge: "Oferta", img: "assets/img/producto-accesorio-beagle.jpg",
    tags: ["paseo", "kit", "regalo"],
    description: "Dúo de cuero vegetal a juego: collar ajustable y correa de 1,5 m. Presentado en caja de regalo de carta algodonada.",
    variants: V_TALLA
  },

  // — Camas y descanso —
  {
    id: "p14", slug: "cama-nube-terciopelo", name: "Cama Nube — Terciopelo",
    category: "camas", price: 79, oldPrice: null, rating: 4.9, reviews: 230,
    badge: null, img: "assets/img/producto-cama-sofa.jpg",
    tags: ["descanso", "cama"],
    description: "Cama de borregueta con núcleo de espuma viscoelástica que recupera la forma. Funda desmontable y lavable a 30°.",
    variants: V_TALLA_CAMA
  },
  {
    id: "p15", slug: "cama-cueva-borregueta", name: "Cama Cueva de Borregueta",
    category: "camas", price: 58.5, oldPrice: null, rating: 4.7, reviews: 112,
    badge: null, img: "assets/img/producto-cama-cueva.jpg",
    tags: ["descanso", "cueva", "gato"],
    description: "Refugio con techo acolchado para perros y gatos que buscan privacidad al dormir. Paredes laterales que abrazan y calientan.",
    variants: null
  },
  {
    id: "p16", slug: "almohadilla-ortopedica-visco", name: "Almohadilla Ortopédica de Visco",
    category: "camas", price: 64, oldPrice: null, rating: 4.8, reviews: 87,
    badge: null, img: "assets/img/producto-cama-durmiente.jpg",
    tags: ["descanso", "ortopedia", "senior"],
    description: "Base de viscoelasticidad certificada para articulaciones senior y recuperaciones. Antideslizante, con funda impermeable interior.",
    variants: null
  },
  {
    id: "p17", slug: "manta-lana-merino", name: "Manta de Lana Merino",
    category: "camas", price: 42, oldPrice: null, rating: 4.6, reviews: 64,
    badge: null, img: "assets/img/producto-cama-duo.jpg",
    tags: ["descanso", "manta", "viaje"],
    description: "Manta tejida en lana merino fina de pastoreo responsable. Regula la temperatura: fresca en verano, cálida en invierno.",
    variants: null
  },

  // — Higiene y cuidado —
  {
    id: "p18", slug: "agua-micelar-ocular-auricular", name: "Agua Micelar Ocular y Auricular",
    category: "higiene", price: 8.9, oldPrice: null, rating: 4.7, reviews: 254,
    badge: null, img: "assets/img/producto-higiene-oreja.jpg",
    tags: ["limpieza", "ojos", "oidos"],
    description: "Solución sin alcohol ni perfume para limpieza diaria de ojos y pabellones auriculares. pH fisiológico, aplicador dosificador.",
    variants: {
      label: "Formato",
      options: [
        { id: "150", label: "150 ml", delta: 0 },
        { id: "300", label: "300 ml", delta: 3.4 }
      ]
    }
  },
  {
    id: "p19", slug: "cepillo-deslanador-acero", name: "Cepillo Deslanador de Acero",
    category: "higiene", price: 19.9, oldPrice: null, rating: 4.8, reviews: 176,
    badge: null, img: "assets/img/producto-higiene-mesa.jpg",
    tags: ["cepillo", "pelaje", "muda"],
    description: "Cepillo de acero inoxidable con dientes redondeados y botón de autolimpieza. Retira pelo suelto sin irritar la piel.",
    variants: null
  },
  {
    id: "p20", slug: "kit-grooming-casa", name: "Kit de Grooming en Casa",
    category: "higiene", price: 39.9, oldPrice: null, rating: 4.5, reviews: 93,
    badge: null, img: "assets/img/producto-higiene-cepillado.jpg",
    tags: ["grooming", "casa", "kit"],
    description: "Cinco herramientas de aseo profesional: cepillo, rascadora, peine, tijeras de punta redonda y toalla de microfibra. Estuche de lino.",
    variants: null
  },
  {
    id: "p21", slug: "champu-avena-calendula", name: "Champú de Avena & Caléndula",
    category: "higiene", price: 14.6, oldPrice: null, rating: 4.6, reviews: 208,
    badge: null, img: "assets/img/producto-higiene-duo.jpg",
    tags: ["champu", "bano", "piel-sensible"],
    description: "Champú suave para piel sensible con avena coloidal y caléndula. Sin sulfatos ni siliconas; deja el pelaje sedoso y fácil de peinar.",
    variants: {
      label: "Formato",
      options: [
        { id: "250", label: "250 ml", delta: 0 },
        { id: "500", label: "500 ml", delta: 6 }
      ]
    }
  },

  // — Productos para gatos —
  {
    id: "p22", slug: "rascador-casa-yute-pino", name: "Rascador-Casa de Yute y Pino",
    category: "gatos", price: 89, oldPrice: null, rating: 4.8, reviews: 141,
    badge: null, img: "assets/img/producto-gato-casa.jpg",
    tags: ["gato", "rascador", "casa"],
    description: "Casa-rascador con base de pino macizo, postes de yute natural y cueva acolchada. Estable, silenciosa y fácil de montar.",
    variants: null
  },
  {
    id: "p23", slug: "vara-juego-plumas", name: "Vara de Juego con Plumas",
    category: "gatos", price: 11.9, oldPrice: null, rating: 4.5, reviews: 167,
    badge: null, img: "assets/img/producto-gato-ventana.jpg",
    tags: ["gato", "juego", "plumas"],
    description: "Vara telescópica de bambú con plumas naturales de recambio e hilo de cáñamo. Estimula el instinto de caza sin esfuerzo.",
    variants: null
  },
  {
    id: "p24", slug: "torre-rascador-nordic", name: "Torre Rascador Nordic",
    category: "gatos", price: 129, oldPrice: null, rating: 4.9, reviews: 58,
    badge: "Top ventas", img: "assets/img/producto-gato-rascador.jpg",
    tags: ["gato", "torre", "rascador"],
    description: "Torre de tres niveles con plataformas escalonadas, hamaca y base ancha. Yute envuelto a mano; postes de sisal de recambio.",
    variants: null
  },
  {
    id: "p25", slug: "ratones-tela-tres", name: "Set de Ratones de Tela — x3",
    category: "gatos", price: 9.4, oldPrice: null, rating: 4.4, reviews: 119,
    badge: null, img: "assets/img/producto-gato-juego.jpg",
    tags: ["gato", "juego", "ratones"],
    description: "Tres ratones cosidos en franela con hierba gatera en el interior. Ligeros para lanzar; perfectos para juegos de persecución.",
    variants: null
  },
  {
    id: "p26", slug: "manta-nido-90-120", name: "Manta Nido 90 × 120",
    category: "gatos", price: 36.5, oldPrice: null, rating: 4.7, reviews: 72,
    badge: null, img: "assets/img/producto-gato-manta.jpg",
    tags: ["gato", "manta", "descanso"],
    description: "Manta gruesa de punto trenzado para sofás y ventaneras. Doble cara: rizo suave y lado liso antideslizante.",
    variants: null
  }
];