export const categories = [
  {
    id: "calor",
    name: "Calor",
    description: "Hornos rotativos, convectores y de mampostería.",
    icon: "Flame"
  },
  {
    id: "movimiento",
    name: "Movimiento",
    description: "Amasadoras, batidoras y sobadoras de alto rendimiento.",
    icon: "Activity"
  },
  {
    id: "produccion",
    name: "Producción",
    description: "Líneas automatizadas, formadoras y divisoras.",
    icon: "Settings"
  },
  {
    id: "insumos",
    name: "Insumos y Utensilios",
    description: "Latas, carros, moldes y herramientas de uso profesional.",
    icon: "Tool"
  }
];

export const products = [
  {
    id: "horno-rotativo-100",
    categoryId: "calor",
    name: "Horno Rotativo HR-100",
    shortDescription: "Horno rotativo para 15 bandejas, panel digital y alta recuperación térmica.",
    features: [
      "Capacidad: 15 bandejas 60x40 cm",
      "Quemador centralizado",
      "Controlador electrónico de temperatura",
      "Estructura en acero inoxidable 304"
    ],
    image: "https://images.unsplash.com/photo-1586950296766-ea902f5a54cc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "amasadora-rapida-50",
    categoryId: "movimiento",
    name: "Amasadora Rápida AR-50",
    shortDescription: "Amasadora de 50 litros con doble velocidad y batea de acero macizo.",
    features: [
      "Capacidad de harina: 50 kg",
      "Dos velocidades de trabajo",
      "Motor industrial de 3 HP",
      "Rejilla de seguridad con corte automático"
    ],
    image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sobadora-pesada",
    categoryId: "movimiento",
    name: "Sobadora Pesada Industrial",
    shortDescription: "Sobadora de gran porte para trabajo continuo.",
    features: [
      "Rodillos de acero aleado de 160mm",
      "Motor 4 HP",
      "Mesada de acero inoxidable",
      "Sistema de transmisión por engranajes rectos"
    ],
    image: "https://images.unsplash.com/photo-1563805042-7684c8e9e5cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "armadora-pan",
    categoryId: "produccion",
    name: "Armadora de Pan Automática",
    shortDescription: "Equipo de formación continua para panes, baguettes y flautas.",
    features: [
      "Sistema de rolos anti-adherentes",
      "Bandas transportadoras de grado alimenticio",
      "Regulación milimétrica de formato",
      "Producción: hasta 1500 baguettes/hora"
    ],
    image: "https://images.unsplash.com/photo-1579697096985-41fe1430e524?auto=format&fit=crop&q=80&w=800"
  }
];
