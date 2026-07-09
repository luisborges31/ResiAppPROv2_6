import { CalculationResult } from "../types";

/**
 * Calculates all resin project costs and recommended selling prices.
 */
export function calculateProjectCosts(inputs: {
  resinVolume: number; // ml
  resinPricePerKg: number; // currency per kg
  resinDensity: number; // g/cm³ or g/ml
  hardwareCost: number;
  inclusionsCost: number;
  packagingCost: number;
  workHours: number;
  hourlyRate: number;
  consumablesPercent: number; // % on direct materials
  electricityCost: number;
  defectRate: number; // %
  complexityFactor: number; // e.g., 1.15
}): CalculationResult {
  const {
    resinVolume,
    resinPricePerKg,
    resinDensity,
    hardwareCost,
    inclusionsCost,
    packagingCost,
    workHours,
    hourlyRate,
    consumablesPercent,
    electricityCost,
    defectRate,
    complexityFactor
  } = inputs;

  // 1. Calculate weight of resin: volume * density
  const resinWeightGrams = resinVolume * resinDensity;

  // 2. Cost of resin: weight (kg) * price per kg
  const resinCost = (resinWeightGrams * resinPricePerKg) / 1000;

  // 3. Direct materials subtotal
  const directMaterialsSubtotal =
    resinCost + Number(hardwareCost) + Number(inclusionsCost) + Number(packagingCost);

  // 4. Consumibles invisibles
  const consumablesCost = directMaterialsSubtotal * (Number(consumablesPercent) / 100);

  // 5. Total materials cost
  const totalMaterialsCost = directMaterialsSubtotal + consumablesCost;

  // 6. Labor cost
  const laborCost = Number(workHours) * Number(hourlyRate);

  // 7. Base production cost (Materials + Labor + fixed energy costs)
  const baseProductionCost = totalMaterialsCost + laborCost + Number(electricityCost);

  // 8. Adjust for artistic complexity
  const costAdjustedForComplexity = baseProductionCost * Number(complexityFactor);

  // 9. Absorb risks of defects (merma)
  const defectFactor = Number(defectRate) / 100;
  const finalRealCost =
    defectFactor < 1 ? costAdjustedForComplexity / (1 - defectFactor) : costAdjustedForComplexity;

  // Suggested selling prices
  const wholesalePrice = finalRealCost * 1.5;
  const retailPrice = finalRealCost * 2.0;
  const premiumPrice = finalRealCost * 3.0;

  // Health signals
  const isHourlyRateLow = Number(hourlyRate) < 8.5;
  const highMaterialsRisk = totalMaterialsCost > retailPrice * 0.4;

  return {
    resinWeightGrams,
    resinCost,
    directMaterialsSubtotal,
    consumablesCost,
    totalMaterialsCost,
    laborCost,
    finalRealCost,
    wholesalePrice,
    retailPrice,
    premiumPrice,
    isHourlyRateLow,
    highMaterialsRisk
  };
}

/**
 * Calculates volume of a rectangular prism mold in ml (cm³).
 */
export function calculateRectangularVolume(length: number, width: number, height: number): number {
  if (length <= 0 || width <= 0 || height <= 0) return 0;
  return length * width * height;
}

/**
 * Calculates volume of a cylindrical / circular mold in ml (cm³).
 */
export function calculateCylindricalVolume(diameter: number, height: number): number {
  if (diameter <= 0 || height <= 0) return 0;
  const radius = diameter / 2;
  return Math.PI * radius * radius * height;
}
