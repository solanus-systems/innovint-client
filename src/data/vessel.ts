import InnoVintObject from "./object.ts";
import InnoVintAccessData from "./access.ts";
import { InnoVintWeightOrVolume } from "./unit.ts";

type InnoVintVesselColor = "RED" | "WHITE" | "ROSÉ" | "N/A" | "" | null;
type InnoVintVesselType =
  | "AMPHORA"
  | "BARREL"
  | "BIN"
  | "CARBOY"
  | "EGG"
  | "KEG"
  | "STEEL_DRUM"
  | "SUTTER"
  | "TANK"
  | "TIRAGE";

export default interface InnoVintVessel extends InnoVintObject {
  access: InnoVintAccessData;
  capacity: InnoVintWeightOrVolume;
  volume: InnoVintWeightOrVolume;
  weight: InnoVintWeightOrVolume;
  code: string;
  color?: InnoVintVesselColor;
  vesselType: InnoVintVesselType;
  lotId: string;
  archived?: boolean;
}
