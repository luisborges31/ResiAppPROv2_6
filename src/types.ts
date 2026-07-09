export interface ResinPreset {
  id: string;
  name: string;
  pricePerKg: number;
  density: number; // in g/ml or g/cm3
  ratio: string; // e.g., "1:1", "2:1", "3:1"
}

export interface SavedProject {
  id: string;
  projectName: string;
  date: string;
  currency: string;
  
  // Input parameters stored (allows full restoration!)
  resinVolume: number;
  resinPricePerKg: number;
  resinDensity: number;
  hardwareCost: number;
  inclusionsCost: number;
  packagingCost: number;
  workHours: number;
  hourlyRate: number;
  consumablesPercent: number;
  electricityCost: number;
  defectRate: number;
  complexityFactor: number;
  
  // Results
  finalRealCost: number;
  wholesalePrice: number;
  retailPrice: number;
  premiumPrice: number;
  
  notes?: string;
  checklistState?: Record<string, boolean>;
}

export interface CalculationResult {
  resinWeightGrams: number;
  resinCost: number;
  directMaterialsSubtotal: number;
  consumablesCost: number;
  totalMaterialsCost: number;
  laborCost: number;
  finalRealCost: number;
  wholesalePrice: number;
  retailPrice: number;
  premiumPrice: number;
  isHourlyRateLow: boolean;
  highMaterialsRisk: boolean;
}
