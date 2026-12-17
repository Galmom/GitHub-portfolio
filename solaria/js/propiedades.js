/* Solaria — datos de propiedades (ficticios, demostrativos) */
const PROPIEDADES = [
  {
    id: 'p01', img: 'assets/img/p01.jpg',
    alt: 'Casa moderna de dos plantas con fachada blanca y grandes ventanales',
    titulo: 'Casa escultural en Palermo Soho',
    operacion: 'venta', tipo: 'casa', ubicacion: 'Palermo',
    precio: 'USD 485.000',
    caracteres: ['4 ambientes', '240 m²', 'Jardín'],
    destacada: true
  },
  {
    id: 'p02', img: 'assets/img/p02.jpg',
    alt: 'Casa de campo con piscina y césped entre árboles',
    titulo: 'Casa con piscina en Nordelta',
    operacion: 'venta', tipo: 'casa', ubicacion: 'Tigre',
    precio: 'USD 720.000',
    caracteres: ['5 ambientes', '380 m²', 'Pileta'],
    destacada: true
  },
  {
    id: 'p03', img: 'assets/img/p03.jpg',
    alt: 'Fachada de casa moderna revestida en piedra y madera',
    titulo: 'Casa de estilo en San Isidro',
    operacion: 'venta', tipo: 'casa', ubicacion: 'San Isidro',
    precio: 'USD 395.000',
    caracteres: ['4 ambientes', '260 m²', 'Sum'],
    destacada: false
  },
  {
    id: 'p04', img: 'assets/img/p04.jpg',
    alt: 'Casa de lujo iluminada al anochecer con piscina reflectada',
    titulo: 'Refugio nocturno en Tigre',
    operacion: 'venta', tipo: 'casa', ubicacion: 'Tigre',
    precio: 'USD 850.000',
    caracteres: ['6 ambientes', '520 m²', 'Dock propio'],
    destacada: true
  },
  {
    id: 'p05', img: 'assets/img/p05.jpg',
    alt: 'Living de departamento con techos altos y piso de madera',
    titulo: 'Departamento diáfano en Palermo',
    operacion: 'venta', tipo: 'departamento', ubicacion: 'Palermo',
    precio: 'USD 185.000',
    caracteres: ['3 ambientes', '78 m²', 'Balcón'],
    destacada: false
  },
  {
    id: 'p06', img: 'assets/img/p06.jpg',
    alt: 'Fachada de PH con jardín frontal y entrada de garaje',
    titulo: 'PH con patio en Villa Crespo',
    operacion: 'venta', tipo: 'ph', ubicacion: 'Villa Crespo',
    precio: 'USD 145.000',
    caracteres: ['3 ambientes', '92 m²', 'Patio'],
    destacada: false
  },
  {
    id: 'p07', img: 'assets/img/p07.jpg',
    alt: 'Interior de departamento con sala luminosa y decoración minimalista',
    titulo: 'Departamento de diseño en Recoleta',
    operacion: 'alquiler', tipo: 'departamento', ubicacion: 'Recoleta',
    precio: 'USD 1.400/mes',
    caracteres: ['2 ambientes', '65 m²', 'Amoblado'],
    destacada: true
  },
  {
    id: 'p08', img: 'assets/img/p08.jpg',
    alt: 'Baño de departamento con revestimientos de piedra y ventana al patio',
    titulo: 'PH con terraza en Belgrano R',
    operacion: 'alquiler', tipo: 'ph', ubicacion: 'Belgrano',
    precio: 'USD 980/mes',
    caracteres: ['3 ambientes', '88 m²', 'Terraza'],
    destacada: false
  },
  {
    id: 'p09', img: 'assets/img/p09.jpg',
    alt: 'Cocina integrada de departamento con isla central y barritas',
    titulo: 'Departamento moderno en Palermo',
    operacion: 'alquiler', tipo: 'departamento', ubicacion: 'Palermo',
    precio: 'USD 1.150/mes',
    caracteres: ['2 ambientes', '70 m²', 'Cocina integrada'],
    destacada: false
  },
  {
    id: 'p10', img: 'assets/img/p10.jpg',
    alt: 'Fachada de edificio de departamentos con balcones y vegetación',
    titulo: 'PH con balcón en Villa Urquiza',
    operacion: 'alquiler', tipo: 'ph', ubicacion: 'Villa Urquiza',
    precio: 'USD 760/mes',
    caracteres: ['2 ambientes', '60 m²', 'Balcón'],
    destacada: false
  },
  {
    id: 'p11', img: 'assets/img/p11.jpg',
    alt: 'Living de departamento moderno con sillones claros y ventanales',
    titulo: 'Loft en Puerto Madero',
    operacion: 'alquiler', tipo: 'departamento', ubicacion: 'Puerto Madero',
    precio: 'USD 2.100/mes',
    caracteres: ['3 ambientes', '95 m²', 'Vista al río'],
    destacada: false
  },
  {
    id: 'p12', img: 'assets/img/p12.jpg',
    alt: 'Interior de departamento con dormitorio en suite y luz natural',
    titulo: 'Departamento íntimo en Villa Crespo',
    operacion: 'alquiler', tipo: 'departamento', ubicacion: 'Villa Crespo',
    precio: 'USD 640/mes',
    caracteres: ['1 ambiente', '42 m²', 'Expensas incluidas'],
    destacada: false
  }
];

const UBICACIONES = [...new Set(PROPIEDADES.map(p => p.ubicacion))].sort();