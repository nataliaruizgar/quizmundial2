import type { CardType } from "@/types/quiz";

export const cardTypes: CardType[] = [
  {
    id: "champion",
    name: "El Campeón",
    scoreRange: [80, 99],
    color: "gold",
    colorLight: "gold-light",
    gradientFrom: "#D4A017",
    gradientTo: "#E8751A",
    tone: "Pocos negocios en México están tan listos como el tuyo. Solo faltan detalles.",
    tagline: "Tu negocio puede aprovechar el Mundial al máximo",
  },
  {
    id: "first_division",
    name: "Primera División",
    scoreRange: [65, 79],
    color: "silver",
    colorLight: "silver-light",
    gradientFrom: "#006847",
    gradientTo: "#0B9E57",
    tone: "Estás por encima de la mayoría. Quedan huecos fáciles de cerrar.",
    tagline: "Tu negocio está listo, con ajustes menores",
  },
  {
    id: "reinforcements",
    name: "Refuerzos",
    scoreRange: [45, 64],
    color: "bronze",
    colorLight: "bronze-light",
    gradientFrom: "#E4007C",
    gradientTo: "#7B2D8E",
    tone: "Tienes con qué competir, pero hay brechas que no pueden esperar.",
    tagline: "Tu negocio compite, pero hay huecos que cerrar antes",
  },
  {
    id: "time_to_enter",
    name: "Hora de Entrar",
    scoreRange: [0, 44],
    color: "dark-card",
    colorLight: "dark-red",
    gradientFrom: "#CE1126",
    gradientTo: "#3A0A0F",
    tone: "Muchos están igual que tú. La diferencia la hace quien se prepara primero.",
    tagline: "Tu negocio aún no está listo para el Mundial",
  },
];

export function getCardType(score: number): CardType {
  const card = cardTypes.find(
    (c) => score >= c.scoreRange[0] && score <= c.scoreRange[1]
  );
  return card ?? cardTypes[cardTypes.length - 1];
}
