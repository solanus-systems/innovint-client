type InnoVintWeightOrVolumeUnit =
  | "gal"
  | "gallons"
  | "gallon"
  | "hl"
  | "hL"
  | "liters"
  | "litres"
  | "L"
  | "pg"
  | "PG"
  | "kg"
  | "kilograms"
  | "lbs"
  | "tonne"
  | "tonnes"
  | "tons"
  | "ton";

export interface InnoVintWeightOrVolume {
  value: number;
  unit: InnoVintWeightOrVolumeUnit;
}
