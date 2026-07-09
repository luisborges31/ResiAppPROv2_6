import { ResinPreset } from "../types";

export const DEFAULT_RESIN_PRESETS: ResinPreset[] = [
  { id: "std-1-1", name: "Epoxi Estándar (1:1 - Llaveros/Joyas)", pricePerKg: 32, density: 1.1, ratio: "1:1" },
  { id: "coat-2-1", name: "Epoxi Autonivelante (2:1 - Cuadros/Coasters)", pricePerKg: 38, density: 1.08, ratio: "2:1" },
  { id: "deep-3-1", name: "Epoxi Gran Espesor (3:1 - Río/Maderas)", pricePerKg: 45, density: 1.05, ratio: "3:1" },
  { id: "uv-quick", name: "Resina UV Rápida (Curado Lámpara)", pricePerKg: 65, density: 1.15, ratio: "Monocomponente" }
];

export const COMPLEXITY_FACTORS = [
  { value: 1.0, label: "Estándar (1.0x)", desc: "Un solo vertido, sin efectos complejos" },
  { value: 1.15, label: "Intermedio (1.15x)", desc: "Múltiples colores, glitter, capas sencillas" },
  { value: 1.3, label: "Avanzado (1.30x)", desc: "Efecto geoda, flores preservadas delicadas, olas" },
  { value: 1.5, label: "Obra Maestra (1.50x)", desc: "Vertidos ultra profundos, madera tallada, alta precisión" }
];

export const CURRENCIES = [
  { symbol: "$", label: "USD ($)" },
  { symbol: "€", label: "EUR (€)" },
  { symbol: "MXN$", label: "MXN ($)" },
  { symbol: "COP$", label: "COP ($)" },
  { symbol: "ARS$", label: "ARS ($)" },
  { symbol: "CLP$", label: "CLP ($)" },
  { symbol: "PEN$", label: "PEN (S/.)" }
];

export const DEFAULT_CURING_STEPS = [
  { id: "step-1", label: "Preparar espacio y nivelar mesa de trabajo" },
  { id: "step-2", label: "Calcular y medir partes A y B con báscula de precisión" },
  { id: "step-3", label: "Mezclar suavemente durante 3 minutos evitando burbujas" },
  { id: "step-4", label: "Añadir pigmentos o micas y reposar para desgasificar" },
  { id: "step-5", label: "Colocar flores preservadas o herrajes decorativos" },
  { id: "step-6", label: "Verter resina lentamente por el borde del molde" },
  { id: "step-7", label: "Pasar soplete/alcohol isopropílico para romper burbujas superficiales" },
  { id: "step-8", label: "Cubrir para evitar polvo y dejar curar 24-48 horas" },
  { id: "step-9", label: "Desmoldar, lijar rebabas y aplicar pulido final" }
];
