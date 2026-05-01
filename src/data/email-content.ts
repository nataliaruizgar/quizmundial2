import type {
  AttributeCode,
  BusinessCategory,
  CardTypeId,
} from "@/types/quiz";

/**
 * GapId mirrors the ids defined in src/data/gaps.ts. Kept as a string union
 * here so the email content layer can index gap-specific copy directly without
 * importing the runtime gap definitions.
 */
export type GapId =
  | "no_online_store"
  | "social_only"
  | "no_intl_cards"
  | "no_shipping"
  | "no_stock"
  | "no_client_db"
  | "not_on_google"
  | "no_sat"
  | "no_invoices";

// ─────────────────────────────────────────────────────────────────────────────
// 1. SUBJECT + PREHEADER
// ─────────────────────────────────────────────────────────────────────────────

export const emailSubject: Record<CardTypeId, (score: number) => string> = {
  champion: (score) => `Tu negocio juega como campeón — ${score}/99`,
  first_division: (score) => `Tu negocio está en Primera División — ${score}/99`,
  reinforcements: (score) => `Tu negocio necesita refuerzos — ${score}/99`,
  time_to_enter: (score) =>
    `Tu negocio aún no está listo para el partido — ${score}/99`,
};

export const emailPreheader: Record<CardTypeId, (score: number) => string> = {
  champion: (score) =>
    `Tu nivel Mundial 2026. El Campeón. ${score}/99. Pocos negocios en México llegan tan listos.`,
  first_division: (score) =>
    `Tu nivel Mundial 2026. Primera División. ${score}/99. Estás por encima de la mayoría.`,
  reinforcements: (score) =>
    `Tu nivel Mundial 2026. Refuerzos. ${score}/99. Tu negocio compite, pero hay 3 huecos que cerrar antes del Mundial.`,
  time_to_enter: (score) =>
    `Tu nivel Mundial 2026. Hora de Entrar. ${score}/99. Lo que sigue es tu plan para entrar al partido a tiempo.`,
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. TIER VERDICT (paragraph below tier name + score)
// ─────────────────────────────────────────────────────────────────────────────

export const tierVerdict: Record<CardTypeId, string> = {
  champion:
    "Pocos negocios en México llegan al Mundial tan listos como el tuyo. Lo que sigue son detalles para afinar — la diferencia entre aprovecharlo bien y aprovecharlo al máximo está en los siguientes pasos.",
  first_division:
    "Estás por encima de la mayoría de las PyMEs en México. Lo más importante ya está cubierto, y los huecos que quedan son fáciles de cerrar antes del Mundial. Con un par de ajustes tu negocio puede jugar como campeón.",
  reinforcements:
    "Tienes con qué competir, pero hay brechas que no pueden esperar. La buena noticia: con cambios concretos en las próximas 4 semanas puedes subir a Primera División antes de que arranque el Mundial.",
  time_to_enter:
    "Todo equipo tiene que entrenar antes de jugar, y tu negocio está en esa etapa. La diferencia la hace quien empieza a entrenar primero. Lo que sigue es tu plan para entrar al partido a tiempo.",
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. "LO QUE TIENES A FAVOR" — by attribute
//    `high` is rendered when that attribute scores ≥70.
//    `medium` is rendered when no attribute reaches 70 and this is the highest.
//    Heading on both variants: "Lo que tienes a favor"
// ─────────────────────────────────────────────────────────────────────────────

export const strengthByAttribute: Record<
  AttributeCode,
  { high: string; medium: string }
> = {
  DIG: {
    high: "tu presencia digital ya está construida. Tu negocio aparece cuando lo buscan — y eso es algo que la mayoría de las PyMEs en México aún no tiene.",
    medium:
      "tu presencia digital. No está completa, pero ya hay base para construir sobre ella.",
  },
  COB: {
    high: "tu sistema de cobro ya acepta tarjetas nacionales e internacionales — que es lo que un cliente espera, incluyendo turistas. Es una ventaja real frente a la mayoría de los negocios.",
    medium:
      "tu cobro. Ya tienes con qué empezar a operar y eso es punto de partida.",
  },
  ENV: {
    high: "ya envías a todo México. Esa flexibilidad es lo que más impacto tiene durante el Mundial, cuando tus clientes pueden estar en cualquier ciudad.",
    medium:
      "tus envíos. Ya entregas a algún cliente fuera de tu local — esa lógica solo hay que ampliarla.",
  },
  INV: {
    high: "tu inventario y capacidad de respuesta están listos para escalar. Cuando llegue el pico de demanda, no te va a tomar por sorpresa.",
    medium:
      "tu inventario. Tienes producto que mover y cierta capacidad de respuesta para crecer.",
  },
  CLI: {
    high: "tienes tu base de clientes organizada. Volver a venderle a quien ya te compró cuesta hasta 5 veces menos que conseguir un cliente nuevo — y tú ya tienes esto cubierto.",
    medium:
      "tu relación con clientes. Tienes contactos sobre los cuales construir.",
  },
  PRO: {
    high: "tu parte legal está sólida (RFC activo + facturación). Es la base que abre la puerta a todo lo demás — sin ella no se puede cobrar con tarjetas, facturar a clientes ni operar una tienda en línea formalmente. Muchos negocios siguen atorados ahí; tú ya lo tienes resuelto.",
    medium:
      "tu parte legal. Ya tienes parte de tu negocio formalizado — completarlo abre la puerta a pagos con tarjeta, facturación y tienda en línea formal.",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. PRIORITY BLOCKS — extended copy by gap, with optional industry overrides
// ─────────────────────────────────────────────────────────────────────────────

export interface PriorityCopy {
  /** Section heading (no numbering — number is added by the renderer) */
  title: string;
  /** Main body — may contain \n\n for paragraph breaks */
  body: string;
  /** Optional "Por qué pesa más en X" line, keyed by business category. Render only the one that matches the user's category. */
  industryAngles: Partial<Record<BusinessCategory, string>>;
  /** Action paragraph after "→ Qué hacer:" */
  whatToDo: string;
  /** Optional CTA button. Some gaps have no T1 product CTA (no_stock, no_sat, no_invoices). */
  cta?: { label: string; url: string };
}

export const gapPriorities: Record<GapId, PriorityCopy> = {
  social_only: {
    title: "Vendes solo en redes sociales y WhatsApp",
    body: "Las redes te dan visibilidad, pero no son tuyas. Un cambio de algoritmo y desapareces. Tus seguidores no son tus clientes hasta que te compran — y desde Instagram un comprador tiene que escribirte, esperar respuesta, mandarte transferencia y confiar en que llega. Esa fricción te está costando ventas todos los días.",
    industryAngles: {
      physical_products:
        "Tu producto se ve bien en redes, pero el interés que generas se enfría cuando el comprador tiene que escribirte, esperar respuesta y mandar transferencia. Tu tienda en línea cierra la venta cuando tu cliente quiere comprarte, sin importar la hora o el día.",
      food_beverage:
        "Este vertical depende de pedido recurrente. Sin tu tienda en línea, cada vez que un cliente quiera volver a pedirte tiene que escribirte de nuevo — y muchos no lo hacen.",
      health_wellness:
        "Tus clientes compran por confianza y resultados. Tu tienda en línea te da espacio para mostrar testimonios, ingredientes, descripciones largas y agendar citas — algo que un post de Instagram no alcanza. Y si vendes productos consumibles como suplementos o cosméticos, tu cliente puede recomprar en un clic en lugar de escribirte cada vez.",
      digital:
        "En redes construyes audiencia, pero el cliente que decide pagarte hoy se topa con fricción innecesaria — un DM, una transferencia, un comprobante. Una landing o tienda en línea propia capta la venta sin pasar por seis pasos.",
    },
    whatToDo:
      "Crea tu tienda con T1 Tienda. En menos de 1 minuto queda publicada, lista para cobrar y enviar el mismo día. No necesitas saber de programación ni diseño.",
    cta: { label: "Crear mi tienda en T1", url: "https://t1.com" },
  },

  no_online_store: {
    title: "Sin tienda en línea propia",
    body: "Solo el 11% de las PyMEs mexicanas vende exclusivamente en canales digitales (AMVO, Estudio de Venta Online 2025). Una tienda en línea es como una sucursal digital abierta 24/7: cualquier persona, en cualquier ciudad, puede ver todo lo que vendes y comprarte sin que tengas que estar pendiente.\n\nSin ella dependes del paso por tu local, del tiempo que dediques a contestar mensajes o del algoritmo en redes sociales. Y eso es justo lo que el Mundial pone a prueba: una tienda en línea te conecta con clientes en todo México, no solo con los que pasan por tu local.",
    industryAngles: {
      physical_products:
        "Tu catálogo se beneficia mucho de mostrar foto, variantes (talla, color, modelo), stock y precios al instante. Por WhatsApp todo eso se convierte en mensajes ida y vuelta — y la mayoría de los clientes no aguantan esa fricción para una compra.",
      food_beverage:
        "Tus mejores clientes son los recurrentes — el del café del lunes, el de la salsa del fin de mes. Sin tienda en línea esa recurrencia depende de que se acuerden de ti y te escriban. Con tienda propia vuelven solos.",
      health_wellness:
        "Comprar productos de salud y bienestar pasa por leer descripciones largas, ver ingredientes y comparar con otros productos. Tu tienda en línea te permite mostrar fotos desde distintos ángulos, descripción detallada, precio, ingredientes y reseñas de clientes — todo en un solo lugar, sin que tengas que mandar mensajes para resolver dudas.",
      digital:
        "Tus clientes esperan poder pagar y empezar al instante, sin intervención humana. Tu tienda en línea o página de pago entrega esa experiencia: te pagan, reciben acceso o entrega automática, y listo. Sin eso, escalar significa contestar mensajes 24/7.",
    },
    whatToDo:
      "Crea tu tienda con T1 Tienda en menos de 1 minuto. Describes lo que quieres vender en una frase y queda publicada, lista para cobrar y enviar el mismo día. No necesitas saber de programación ni diseño.",
    cta: { label: "Crear mi tienda en T1", url: "https://t1.com" },
  },

  no_intl_cards: {
    title: "No aceptas tarjetas internacionales",
    body: "Se esperan 280,000 turistas extranjeros adicionales a México durante el Mundial, con gasto promedio de ~$700 USD por persona (Deloitte). Si no puedes cobrarles, ningún turista te paga, aunque quiera.",
    industryAngles: {
      physical_products:
        "El turista que viene al Mundial busca llevarse souvenirs y productos memorables — ropa, artesanías, accesorios, recuerdos del torneo. Si tu cobro no acepta su tarjeta internacional, esa venta no sucede aunque esté frente a tu producto.",
      food_beverage:
        "Tus productos son souvenirs perfectos — café, mezcales, salsas, dulces típicos. Un turista que se lleva 3 productos puede duplicar tu ticket promedio. Pero solo si tienes con qué cobrarles.",
      health_wellness:
        "Hay productos mexicanos en este vertical que no se consiguen en otros países — cosméticos artesanales, ingredientes naturales, tratamientos. El turista que descubre tu marca quiere llevarse algo, pero solo si tienes con qué cobrarle.",
      digital:
        "Tu mercado puede estar en cualquier país, pero sin cobro internacional formal dependes de métodos limitados. Un cliente extranjero que quiere contratarte busca pagar con tarjeta o PayPal — si solo aceptas SPEI o tarjetas nacionales, te descartan antes de empezar.",
    },
    whatToDo:
      "Activa T1 Pagos. Acepta tarjetas nacionales e internacionales, SPEI, Meses Sin Intereses y PayPal. Crea tu link de pago para cobrar y enviarlo por redes sociales sin necesitar terminal física.",
    cta: { label: "Activar T1 Pagos", url: "https://t1.com" },
  },

  no_shipping: {
    title: "No envías a todo el país",
    body: "El Mundial 2026 se juega en CDMX, Guadalajara y Monterrey. Millones de mexicanos y turistas van a moverse durante esos meses, y muchos van a querer llevarse lo que tú vendes. Si solo entregas en tu ciudad, dejas fuera al resto del mercado.",
    industryAngles: {
      physical_products:
        "Los compradores que descubren tus productos en redes o en tu tienda en línea pueden estar en cualquier ciudad. Si solo entregas localmente, todo el tráfico digital que generas se convierte en visitas sin venta. Activar envíos nacionales es lo que convierte audiencia en clientes reales.",
      food_beverage:
        "Tus productos pueden viajar empacados y llegar bien — café, salsas, mezcales, miel, dulces típicos. Cada cliente fuera de tu ciudad que no puedes atender es una venta que estás perdiendo.",
      health_wellness:
        "Tus productos típicamente viajan bien — cremas, suplementos, aceites, accesorios. La fricción no está en el producto, está en no tener configurado el envío. Cada cliente fuera de tu ciudad que no puedes atender es una venta que estás perdiendo.",
    },
    whatToDo:
      "Activa T1 Envíos. Cotiza, compara y envía con las mejores paqueterías y tarifas en segundos. Rastrea, gestiona y controla todos tus envíos en un solo lugar.",
    cta: { label: "Activar T1 Envíos", url: "https://t1.com" },
  },

  no_stock: {
    title: "Te quedarías sin stock en el pico de demanda",
    body: "El Mundial 2026 podría traer hasta +14% en ventas para el pequeño comercio (ANPEC). Eso no es casualidad: es una ventana que solo se abre una vez. Pero quedarte sin producto a media venta convierte un buen mes en una oportunidad perdida.\n\nCada cliente que llega y no encuentra lo que busca se va con tu competencia. Y los que más venden durante el Mundial no son los que tienen el mejor producto — son los que tienen producto cuando los demás se quedaron vacíos.",
    industryAngles: {
      physical_products:
        "En este vertical el inventario manda — no hay forma de improvisar producción en horas. Si tus tallas, colores o modelos clave se agotan en la primera semana del Mundial, las siguientes semanas tu negocio no está en el juego.",
      food_beverage:
        "Durante el Mundial el consumo se concentra en momentos puntuales — días de partido, horarios de transmisión, fines de semana. Cada cliente que no encuentra lo que busca el día clave se va con tu competencia, y esa venta no regresa.",
      health_wellness:
        "Tus productos suelen tener tiempos de elaboración o caducidad que limitan cuánto puedes producir de un día para otro. Si te quedas sin tu producto estrella en pleno pico de demanda, ese cliente busca otra opción — y muchos no vuelven.",
    },
    whatToDo:
      "Habla con tus proveedores esta semana. Pide cotización para el doble de tu inventario habitual y negocia condiciones antes de junio. Si produces tú mismo, evalúa cuánto puedes adelantar.",
    // No CTA — action lives outside T1
  },

  no_client_db: {
    title: "Sin base de clientes organizada",
    body: "Conseguir un cliente nuevo cuesta hasta 5 veces más que volver a venderle a uno que ya te compró (Harvard Business Review, 2014). Pero si no tienes sus datos, cada venta empieza desde cero — el cliente se va y no vuelve porque no tienes cómo recordarle que existes.\n\nCon tu base organizada puedes mandarle un descuento de cumpleaños, avisarle cuando llega algo nuevo, o invitarlo a una promoción exclusiva del Mundial. Eso solo funciona cuando los tienes en un solo lugar, con su historial de compras a la mano.",
    industryAngles: {
      physical_products:
        "El cliente que ya te compró es tu venta más fácil — vuelve por más ropa de la marca que le gustó, repite con alimento de mascota cada mes, busca el siguiente accesorio. Sin saber quién es y cómo contactarlo, esa segunda venta se queda en manos de tu competencia.",
      food_beverage:
        "Este es uno de los verticales con más potencial de recurrencia — el cliente del café del lunes, el de los tamales del fin de semana. Saber quiénes son y cuándo te compraron te permite invitarlos a probar algo nuevo o mandarles una promoción puntual.",
      health_wellness:
        "Tus productos suelen ser consumibles con ciclo de recompra predecible (cremas que duran 6 semanas, suplementos mensuales). Tener la base organizada te permite recordarle al cliente justo cuando está por terminarse el suyo — y esa es la venta más fácil que vas a hacer.",
      digital:
        "La relación con el cliente puede ir mucho más allá de una venta — actualizaciones, módulos nuevos, servicios complementarios, suscripciones. Sin base de clientes organizada, cada lanzamiento empieza desde cero en lugar de aprovechar a quienes ya confiaron en ti.",
    },
    whatToDo:
      "T1 hace la parte técnica fácil — cualquier producto que actives guarda automáticamente al cliente con su contacto y compra. Pero esa base solo vale lo que haces con ella. Define hoy mismo una primera acción concreta: avisar a tus clientes cuando llega producto nuevo, mandar una promo de cumpleaños, o recordarles recomprar cuando se les acaba lo que te llevaron.",
    cta: { label: "Empezar con T1", url: "https://t1.com" },
  },

  not_on_google: {
    title: "No apareces en Google",
    body: "El 46% de las búsquedas en Google tienen intención local (SEMrush). Hay personas a unas calles de ti buscando exactamente lo que vendes — y le compran a alguien más porque no apareces.",
    industryAngles: {
      physical_products:
        'Las búsquedas tipo "tienda de ropa cerca" o "mueblería en CDMX" terminan en una decisión rápida — el que aparece con foto, dirección y reseñas se lleva al cliente. El que no aparece, no compite.',
      food_beverage:
        "Es una compra de momento. Tienen hambre, antojo o están buscando un regalo, ven una opción y entran. No hay tiempo de comparar diez negocios — el que aparezca primero es al que le compran.",
      health_wellness:
        'Las búsquedas en este vertical son muy intencionadas — alguien que busca "spa cerca", "masaje deportivo" o "suplementos de proteína" ya está listo para gastar. Si no apareces, no eres opción. Y la confianza se gana con reseñas: sin Google My Business ni siquiera tienes dónde recibirlas.',
      digital:
        'Tus clientes te buscan por problema, no por marca — "agencia de marketing CDMX", "diseñador web freelance", "consultor de X". Aparecer en Google es la forma más barata de captar leads que ya están listos para contratar.',
    },
    whatToDo:
      "Date de alta gratis en Google My Business. Son 10 minutos. Agrega dirección, horario, fotos de tus productos y métodos de pago aceptados.",
    cta: { label: "Cómo darme de alta en Google", url: "https://business.google.com" },
  },

  no_sat: {
    title: "Tu negocio aún no está dado de alta en el SAT",
    body: "No estar dado de alta no es solo un tema legal — es la puerta de entrada a todo lo demás. Sin RFC activo no puedes cobrar con tarjetas, emitir facturas, abrir cuentas comerciales ni operar una tienda en línea formalmente. Cada herramienta profesional que existe para crecer tu negocio depende de este paso.\n\nCon RFC también puedes deducir tus gastos (renta, equipo, internet), acceder a créditos y vender a clientes que exigen factura — un segmento completo del mercado al que hoy no puedes llegar. El Régimen Simplificado de Confianza es la opción más sencilla para emprendedores con ingresos hasta $3.5M anuales, con tasas de ISR desde 1% y trámites mínimos (SAT 2026).",
    industryAngles: {},
    whatToDo:
      "Inicia tu trámite gratis en sat.gob.mx con tu CURP. Es el primer paso que desbloquea todos los demás.",
    // No CTA — direct action with SAT
  },

  no_invoices: {
    title: "Tu negocio no puede facturar",
    body: "Muchos clientes solo compran donde les pueden facturar — empresas, emprendedores con RFC, profesionistas que deducen sus gastos. Sin esa capacidad quedas fuera de un segmento completo del mercado, sin importar qué tan bueno sea tu producto.\n\nSi ya tienes RFC activo, activar tu facturación electrónica (CFDI) es el siguiente paso. Es lo que te abre la puerta a vender a negocios y clientes formales — un mercado con tickets más altos y compras recurrentes.",
    industryAngles: {},
    whatToDo:
      "Si ya tienes RFC, entra a sat.gob.mx y activa tu facturación electrónica desde la plataforma gratuita del SAT. Si aún no tienes RFC, date de alta primero — sin eso no puedes facturar.",
    // No CTA — direct action with SAT
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. ACTION PLAN — step copy by gap
//
// `preferredSlot` and `alternativeSlot` are guidance for the assembler.
// Slots 1-3 are gap-driven; slot 4 is always the closing campaign step.
// "parallel" means the gap can be added in parallel to whatever step (typically 1 or 2).
// no_client_db = null because it doesn't get its own step — it's resolved by
// activating any T1 product in another step. If no other T1 step exists in the
// plan, the assembler should add a fallback step that activates T1.
// ─────────────────────────────────────────────────────────────────────────────

export type StepSlot = 1 | 2 | 3 | "parallel";

export interface PlanStep {
  preferredSlot: StepSlot;
  alternativeSlot?: StepSlot;
  copy: string;
}

export const planStepByGap: Record<GapId, PlanStep | null> = {
  no_sat: {
    preferredSlot: 1, // always first; bumps everything else by one slot
    copy: "Inicia tu trámite de RFC en sat.gob.mx con tu CURP. Sin esta base no puedes activar pagos formales, facturar ni operar tu tienda en línea — es el primer paso.",
  },
  social_only: {
    preferredSlot: 1,
    alternativeSlot: 2,
    copy: "Crea tu tienda con T1 Tienda en menos de 1 minuto. Solo describes tu negocio en una frase y queda lista, con pagos y envíos conectados, para vender el mismo día. Después sube tus 5-10 productos principales con foto y descripción clara.",
  },
  no_online_store: {
    preferredSlot: 1,
    alternativeSlot: 2,
    copy: "Crea tu tienda con T1 Tienda en menos de 1 minuto. Solo describes tu negocio en una frase y queda lista, con pagos y envíos conectados, para vender el mismo día. Después sube tus 5-10 productos principales con foto y descripción clara.",
  },
  no_intl_cards: {
    preferredSlot: 2,
    copy: "Activa T1 Pagos. Acepta tarjetas nacionales e internacionales a una sola exhibición o con Meses Sin Intereses, SPEI y PayPal. Crea tu link de pago para cobrar y enviarlo por redes sociales.",
  },
  no_invoices: {
    preferredSlot: 2,
    copy: "Activa tu facturación electrónica (CFDI) desde la plataforma gratuita del SAT. Es lo que te abre la puerta a vender a empresas y clientes que necesitan factura.",
  },
  no_shipping: {
    preferredSlot: 2,
    alternativeSlot: 3,
    copy: "Activa T1 Envíos. Cotiza, compara y envía a otras ciudades con las mejores paqueterías y tarifas. Gestiona y rastrea todo desde un solo lugar.",
  },
  not_on_google: {
    preferredSlot: 3,
    copy: "Date de alta en Google My Business. Sube 8-10 fotos de tu negocio y producto, y pídele reseñas a 5 clientes que ya te compraron.",
  },
  no_stock: {
    preferredSlot: "parallel",
    copy: "Habla con tus proveedores. Pide cotización para el doble de tu inventario habitual y negocia condiciones antes de junio. Si produces tú mismo, evalúa cuánto puedes adelantar.",
  },
  no_client_db: null,
};

/** Filler steps used when there are <3 gap-driven steps to fill slots 1-3. */
export const fillerSteps: string[] = [
  "Haz una compra de prueba completa en tu propia tienda para detectar errores antes de que los descubra un cliente real.",
  "Mejora las fotos de tus productos: luz natural, fondo limpio, varios ángulos. La foto vende antes que el precio.",
  "Pídele reseñas a 5 clientes que ya te compraron — un mensaje directo, sin formularios complicados.",
];

/** Step 4 is always the closing pre-Mundial campaign. */
export const finalStepCopy =
  "Lanza una campaña con un descuento a tus contactos existentes para activar las ventas y validar que todo el flujo funciona antes del Mundial.";

// ─────────────────────────────────────────────────────────────────────────────
// 6. INDUSTRY OPPORTUNITY STATS (3 per industry)
// ─────────────────────────────────────────────────────────────────────────────

export interface OpportunityStat {
  text: string;
  source: string;
  url: string;
}

export const industryStats: Record<BusinessCategory, OpportunityStat[]> = {
  physical_products: [
    {
      text: "El Mundial 2026 podría traer hasta +14% en ventas para el pequeño comercio",
      source: "ANPEC",
      url: "https://dereporteros.com/2026/03/05/mundial-2026-esperanza-para-el-pequeno-comercio-mexicano-anpec/",
    },
    {
      text: "El e-commerce en México alcanzó $789 mil MDP en 2024 con crecimiento de 20% anual",
      source: "AMVO 2025",
      url: "https://blog.amvo.org.mx/publicaciones/estudio-sobre-venta-online-en-mexico-2025",
    },
    {
      text: "Hasta 5.5 millones de visitantes llegarán a México por el Mundial 2026",
      source: "SECTUR",
      url: "https://www.notiver.com/nacionales/esperan-5-5-millones-de-turistas-para-el-mundial-sectur/",
    },
  ],
  food_beverage: [
    {
      text: "El Mundial 2026 podría generar hasta $200 mil MDP de derrama en México",
      source: "CONCANACO SERVYTUR",
      url: "https://aristeguinoticias.com/160126/deportes/mundial-2026-mexico-podria-superar-los-3600-mmd-de-derrama-economica-por-la-copa-del-mundo/",
    },
    {
      text: "El Mundial 2026 podría traer hasta +14% en ventas para el pequeño comercio",
      source: "ANPEC",
      url: "https://dereporteros.com/2026/03/05/mundial-2026-esperanza-para-el-pequeno-comercio-mexicano-anpec/",
    },
    {
      text: "Hasta 5.5 millones de visitantes llegarán a México por el Mundial 2026",
      source: "SECTUR",
      url: "https://www.notiver.com/nacionales/esperan-5-5-millones-de-turistas-para-el-mundial-sectur/",
    },
  ],
  health_wellness: [
    {
      text: "280,000 turistas extranjeros llegarán a México durante el Mundial con gasto promedio de ~$700 USD por persona",
      source: "Deloitte",
      url: "https://www2.deloitte.com/mx/es.html",
    },
    {
      text: "El 5% de los clientes más frecuentes genera el 35% de los ingresos en e-commerce",
      source: "Smile.io 2025",
      url: "https://blog.smile.io/ecommerce-customer-loyalty-report/",
    },
    {
      text: "El Mundial 2026 podría traer hasta +14% en ventas para el pequeño comercio",
      source: "ANPEC",
      url: "https://dereporteros.com/2026/03/05/mundial-2026-esperanza-para-el-pequeno-comercio-mexicano-anpec/",
    },
  ],
  digital: [
    {
      text: "El e-commerce en México alcanzó $789 mil MDP en 2024 con crecimiento de 20% anual",
      source: "AMVO 2025",
      url: "https://blog.amvo.org.mx/publicaciones/estudio-sobre-venta-online-en-mexico-2025",
    },
    {
      text: "El 46% de las búsquedas en Google tienen intención local",
      source: "SEMrush",
      url: "https://www.semrush.com/blog/google-search-statistics/",
    },
    {
      text: "El 5% de los clientes más frecuentes genera el 35% de los ingresos en e-commerce",
      source: "Smile.io 2025",
      url: "https://blog.smile.io/ecommerce-customer-loyalty-report/",
    },
  ],
};

export const industryStatsClosing =
  "El negocio que se prepara hoy llega al Mundial listo para jugar como campeón.";

// ─────────────────────────────────────────────────────────────────────────────
// 7. FINAL CTA (closing block before signature)
//
// Logic:
// - if no_sat in detected gaps → "no_sat"
// - else if social_only or no_online_store → "store"
// - else if no_intl_cards → "payments"
// - else if no_shipping → "shipping"
// - else → "default"
// ─────────────────────────────────────────────────────────────────────────────

export type FinalCtaVariant = "no_sat" | "store" | "payments" | "shipping" | "default";

export const finalCtaIntro =
  "T1 te da las herramientas que necesitas en un solo lugar: tienda, pagos y envíos.";

export const finalCtaPhrase: Record<FinalCtaVariant, string> = {
  no_sat:
    "Empieza por lo más urgente: dar de alta tu negocio en el SAT. Sin esa base no puedes activar pagos formales ni operar tu tienda en línea — y todo lo demás depende de eso.",
  store:
    "Empieza por lo que más impacto te da hoy: abrir tu tienda en línea. Es la base sobre la que todo lo demás se conecta.",
  payments:
    "Empieza por activar T1 Pagos. Cobrar con todos los métodos que tus clientes y los turistas esperan es lo que evita perder ventas listas para cerrar.",
  shipping:
    "Empieza por activar T1 Envíos. Llegar a todo México es lo que convierte a quien te descubre online en cliente real, sin importar dónde esté.",
  default:
    "Empieza por el paso que más rápido puedas cerrar — el momentum vale más que el orden perfecto.",
};

export const finalCtaButton = { label: "Visitar T1", url: "https://t1.com" };

export const emailSignature = "— Equipo T1";

// ─────────────────────────────────────────────────────────────────────────────
// 8. ASSEMBLY HELPER — picks the right finalCta variant based on detected gaps
// ─────────────────────────────────────────────────────────────────────────────

export function pickFinalCtaVariant(detectedGapIds: GapId[]): FinalCtaVariant {
  const has = (id: GapId) => detectedGapIds.includes(id);
  if (has("no_sat")) return "no_sat";
  if (has("social_only") || has("no_online_store")) return "store";
  if (has("no_intl_cards")) return "payments";
  if (has("no_shipping")) return "shipping";
  return "default";
}
