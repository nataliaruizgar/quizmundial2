import type { Question } from "@/types/quiz";

export const questions: Question[] = [
  {
    id: "p1",
    number: 1,
    title: "¿Qué tipo de negocio tienes?",
    attributes: [],
    multiSelect: false,
    layout: "card",
    options: [
      {
        id: "physical_products",
        visual: { kind: "icon", name: "Shirt" },
        label: "Productos físicos (ropa, accesorios, hogar, tecnología, mascotas...)",
        scoreValue: null,
      },
      {
        id: "food_beverage",
        visual: { kind: "icon", name: "UtensilsCrossed" },
        label: "Alimentos y bebidas",
        scoreValue: null,
      },
      {
        id: "health_wellness",
        visual: { kind: "icon", name: "Sparkles" },
        label: "Salud y bienestar (suplementos, terapias, belleza, cuidado personal)",
        scoreValue: null,
      },
      {
        id: "digital",
        visual: { kind: "icon", name: "Laptop" },
        label: "Servicios o productos digitales",
        scoreValue: null,
      },
    ],
    devNote: "P1 does not score. It personalizes the diagnosis context.",
  },
  {
    id: "p2",
    number: 2,
    title: "Hoy, ¿dónde vendes tus productos?",
    attributes: ["DIG"],
    multiSelect: true,
    options: [
      {
        id: "physical_store",
        visual: { kind: "icon", name: "Store" },
        label: "Local o tienda física",
        scoreValue: 10,
      },
      {
        id: "marketplaces",
        visual: { kind: "icon", name: "ShoppingCart" },
        label: "Marketplaces (Mercado Libre, Amazon, TikTok Shop...)",
        scoreValue: 20,
      },
      {
        id: "own_store",
        visual: { kind: "icon", name: "Monitor" },
        label: "Tienda en línea propia",
        scoreValue: 35,
      },
      {
        id: "social_media",
        visual: { kind: "icon", name: "Smartphone" },
        label: "Redes sociales (Instagram, TikTok, Facebook)",
        scoreValue: 15,
      },
      {
        id: "whatsapp",
        visual: { kind: "icon", name: "MessageCircle" },
        label: "WhatsApp",
        scoreValue: 10,
      },
    ],
    devNote:
      "Multi-select. More active channels = higher DIG score. Own store weighs most. Sum capped at 90.",
  },
  {
    id: "p3",
    number: 3,
    title: "¿Apareces en Google cuando alguien busca lo que vendes?",
    attributes: ["DIG"],
    multiSelect: false,
    options: [
      {
        id: "yes_gmb",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Sí, me encuentran fácil",
        scoreValue: 95,
      },
      {
        id: "unsure",
        visual: { kind: "icon", name: "HelpCircle", tone: "neutral" },
        label: "No sé, no lo he revisado",
        scoreValue: 50,
      },
      {
        id: "no",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "No, no aparezco",
        scoreValue: 5,
      },
    ],
  },
  {
    id: "p4",
    number: 4,
    title: "Si llega un turista extranjero, ¿puedes cobrarle?",
    attributes: ["COB"],
    multiSelect: false,
    options: [
      {
        id: "intl_and_national",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Sí, acepto tarjetas nacionales e internacionales",
        scoreValue: 95,
      },
      {
        id: "national_only",
        visual: { kind: "emoji", value: "\uD83C\uDDF2\uD83C\uDDFD" },
        label: "Solo tarjetas nacionales",
        scoreValue: 55,
      },
      {
        id: "unsure",
        visual: { kind: "icon", name: "HelpCircle", tone: "neutral" },
        label: "No estoy seguro",
        scoreValue: 35,
      },
      {
        id: "cash_only",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "Solo efectivo o transferencia",
        scoreValue: 5,
      },
    ],
  },
  {
    id: "p4b",
    number: 4.5,
    title: "¿Tus productos se pueden enviar por paquetería?",
    attributes: [],
    multiSelect: false,
    options: [
      {
        id: "yes_shippable",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Sí, son empacados o no perecederos (café, salsas, snacks, miel...)",
        scoreValue: null,
      },
      {
        id: "no_perishable",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "No, son frescos o se preparan al momento",
        scoreValue: null,
      },
    ],
    devNote:
      "P4b only shown for food_beverage. Determines if P5/P6 are relevant. No scoring.",
  },
  {
    id: "p5",
    number: 5,
    title: "Un cliente de otra ciudad quiere comprarte. ¿Puedes enviarle?",
    attributes: ["ENV"],
    multiSelect: false,
    options: [
      {
        id: "all_mexico",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Sí, envío a todo México",
        scoreValue: 95,
      },
      {
        id: "some_cities",
        visual: { kind: "icon", name: "HelpCircle", tone: "neutral" },
        label: "Depende: solo a ciertas ciudades o estados",
        scoreValue: 55,
      },
      {
        id: "local_only",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "No, solo vendo local",
        scoreValue: 5,
      },
    ],
  },
  {
    id: "p6",
    number: 6,
    title:
      "El Mundial arranca y de repente te llegan 5 veces más pedidos de lo normal. ¿Qué pasa?",
    attributes: ["INV"],
    multiSelect: false,
    options: [
      {
        id: "ready_to_scale",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Tengo stock y capacidad para escalar sin problema",
        scoreValue: 95,
      },
      {
        id: "made_to_order",
        visual: { kind: "icon", name: "RefreshCw", tone: "warning" },
        label: "Produzco o surto bajo pedido, puedo ajustarme",
        scoreValue: 55,
      },
      {
        id: "would_run_out",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "Me quedaría sin stock o sin capacidad de atender todo",
        scoreValue: 10,
      },
    ],
  },
  {
    id: "p7",
    number: 7,
    title: "¿Puedes volver a contactar a tus clientes para ofrecerles algo?",
    attributes: ["CLI"],
    multiSelect: false,
    options: [
      {
        id: "organized_db",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Sí, tengo mi base organizada",
        scoreValue: 95,
      },
      {
        id: "some_contacts",
        visual: { kind: "icon", name: "HelpCircle", tone: "neutral" },
        label: "Tengo algunos contactos sueltos",
        scoreValue: 50,
      },
      {
        id: "no_way",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "No, no tengo cómo",
        scoreValue: 5,
      },
    ],
  },
  {
    id: "p8",
    number: 8,
    title: "¿Tu negocio está dado de alta ante el SAT?",
    attributes: ["PRO"],
    multiSelect: false,
    options: [
      {
        id: "yes_rfc",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Sí, tengo RFC activo",
        scoreValue: 95,
      },
      {
        id: "in_progress",
        visual: { kind: "icon", name: "HelpCircle", tone: "neutral" },
        label: "Estoy en proceso",
        scoreValue: 55,
      },
      {
        id: "no",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "No, todavía no",
        scoreValue: 5,
      },
    ],
  },
  {
    id: "p9",
    number: 9,
    title: "¿Puedes emitir facturas a tus clientes?",
    attributes: ["PRO"],
    multiSelect: false,
    options: [
      {
        id: "yes_invoices",
        visual: { kind: "icon", name: "CheckCircle2", tone: "success" },
        label: "Sí, facturo sin problema",
        scoreValue: 95,
      },
      {
        id: "no",
        visual: { kind: "icon", name: "XCircle", tone: "danger" },
        label: "No o no sé cómo",
        scoreValue: 10,
      },
    ],
  },
];
