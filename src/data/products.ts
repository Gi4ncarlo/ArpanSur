import { Product } from '../types';

export const products: Product[] = [
  {
    id: "H-001",
    nombre: "Horno Rotativo HR-100",
    slug: "horno-rotativo-hr-100",
    categoria: "calor",
    descripcionCorta: "Máximo volumen y uniformidad de cocción.",
    descripcionLarga: "El HR-100 es el pilar de las panaderías industriales en la Patagonia. Diseñado para soportar temperaturas extremas y uso continuo de 24 horas. Su sistema rotativo asegura una cocción uniforme en todas las bandejas.",
    especificaciones: [
      "Capacidad: 15 bandejas de 60x40cm",
      "Potencia térmica: 45.000 kcal/h",
      "Tablero electrónico con control de vapor",
      "Construcción íntegra en Acero Inoxidable AISI 304",
      "Consumo eléctrico: 1.5 kW"
    ],
    imagenes: [
      "https://images.unsplash.com/photo-1586950296766-ea902f5a54cc?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1579697096985-41fe1430e524?auto=format&fit=crop&q=80&w=800"
    ],
    destacado: true,
    aplicacion: "Panificadoras de alta producción, hospitales, catering industrial.",
    capacidad: "300 kg/turno",
    dimensiones: "220 x 140 x 180 cm",
    disponible: true
  },
  {
    id: "H-002",
    nombre: "Horno de Mampostería MD-2",
    slug: "horno-mamposteria-md2",
    categoria: "calor",
    descripcionCorta: "Tradición con eficiencia moderna.",
    descripcionLarga: "Unión perfecta entre la inercia térmica del ladrillo refractario y el control digital de temperatura para panes artesanales a escala industrial.",
    especificaciones: [
      "2 Pisos independientes",
      "Quemadores automatizados",
      "Inyección de vapor programable",
      "Puertas basculantes de vidrio templado"
    ],
    imagenes: ["https://images.unsplash.com/photo-1579697096985-41fe1430e524?auto=format&fit=crop&q=80&w=800"],
    destacado: false,
    aplicacion: "Panaderías boutique, producción de pan de masa madre.",
    capacidad: "150 kg/turno",
    disponible: true
  },
  {
    id: "M-001",
    nombre: "Amasadora Industrial AM-50V",
    slug: "amasadora-industrial-am-50v",
    categoria: "movimiento",
    descripcionCorta: "Robustez para masas pesadas.",
    descripcionLarga: "Amasadora de alta resistencia con variador de frecuencia. Ideal para masas de baja hidratación típicas de la región. Su batea maciza garantiza estabilidad.",
    especificaciones: [
      "Capacidad: 50kg de harina (80kg masa)",
      "Motor de 5 HP de alto torque",
      "Variador de velocidad electrónico",
      "Rejilla de seguridad con switch térmico"
    ],
    imagenes: ["https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=800"],
    destacado: true,
    aplicacion: "Panaderías de volumen medio-alto, fábricas de pastas.",
    capacidad: "400 kg/día",
    dimensiones: "110 x 70 x 120 cm",
    disponible: true
  },
  {
    id: "M-002",
    nombre: "Sobadora Pesada SP-600",
    slug: "sobadora-pesada-sp-600",
    categoria: "movimiento",
    descripcionCorta: "Rodillos de acero rectificado.",
    descripcionLarga: "Sobadora de gran porte diseñada para el refinado de masas densas. Sus rodillos de acero aleado soportan presiones extremas sin fatiga.",
    especificaciones: [
      "Ancho de cilindros: 600mm",
      "Motor industrial 4.5 HP",
      "Transmisión reforzada por cadena paso 1 pulgada",
      "Bandejas de entrada/salida en acero inoxidable"
    ],
    imagenes: ["https://images.unsplash.com/photo-1563805042-7684c8e9e5cb?auto=format&fit=crop&q=80&w=800"],
    destacado: false,
    aplicacion: "Producción de galletas, pan de campo, masa de empanadas.",
    disponible: true
  },
  {
    id: "P-001",
    nombre: "Divisora Pesadora Automática",
    slug: "divisora-automatica-da-100",
    categoria: "produccion",
    descripcionCorta: "División exacta sin castigar la masa.",
    descripcionLarga: "Sistema de división por succión que mantiene la estructura alveolar de la masa. Precisión milimétrica en el gramado.",
    especificaciones: [
      "Rango de peso: 50g a 800g",
      "Producción: hasta 2000 piezas/h",
      "Tolva con recubrimiento de teflón industrial",
      "Control de velocidad por inverter"
    ],
    imagenes: ["https://images.unsplash.com/photo-1579697096985-41fe1430e524?auto=format&fit=crop&q=80&w=800"],
    destacado: true,
    aplicacion: "Líneas de producción automatizadas.",
    capacidad: "2000 piezas/hora",
    disponible: true
  },
  {
    id: "P-002",
    nombre: "Formadora de Pan Panini F-3",
    slug: "formadora-pan-panini-f3",
    categoria: "produccion",
    descripcionCorta: "Formado uniforme de piezas.",
    descripcionLarga: "Máquina versátil para el formado de flautas, mignones y piezas largas. Ajustes simples para cambiar de formato en segundos.",
    especificaciones: [
      "Regulación de presión de rolos",
      "Cintas de fieltro industrial",
      "Estructura anti-vibratoria",
      "Motor 2 HP"
    ],
    imagenes: ["https://images.unsplash.com/photo-1579697096985-41fe1430e524?auto=format&fit=crop&q=80&w=800"],
    destacado: false,
    aplicacion: "Panificadoras industriales.",
    disponible: true
  },
  {
    id: "I-001",
    nombre: "Carro Panadero Estándar",
    slug: "carro-panadero-estandar-15",
    categoria: "insumos-y-utensilios",
    descripcionCorta: "Acero inoxidable para altas temperaturas.",
    descripcionLarga: "Carros diseñados para resistir el choque térmico constante. Ruedas de resina resistentes a 280°C.",
    especificaciones: [
      "Capacidad: 15 bandejas",
      "Estructura de tubo cuadrado 25x25mm",
      "Soldaduras de precisión TIG",
      "Ruedas con rulemanes blindados"
    ],
    imagenes: ["https://images.unsplash.com/photo-1586950296766-ea902f5a54cc?auto=format&fit=crop&q=80&w=800"],
    destacado: false,
    aplicacion: "Uso general en hornos rotativos.",
    disponible: true
  },
  {
    id: "I-002",
    nombre: "Latas de Alumino Perforado",
    slug: "latas-aluminio-perforadas",
    categoria: "insumos-y-utensilios",
    descripcionCorta: "Transmisión de calor instantánea.",
    descripcionLarga: "Latas de aluminio de grado alimenticio con perforaciones estratégicas para permitir el paso de aire caliente en hornos de convección.",
    especificaciones: [
      "Medidas: 60x40 cm",
      "Aluminio 1.5mm de espesor",
      "Bordes reforzados",
      "Apto para lavado industrial"
    ],
    imagenes: ["https://images.unsplash.com/photo-1586950296766-ea902f5a54cc?auto=format&fit=crop&q=80&w=800"],
    destacado: false,
    aplicacion: "Producción de baguettes y pan de corteza fina.",
    disponible: true
  }
];
