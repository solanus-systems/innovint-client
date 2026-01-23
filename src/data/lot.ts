import InnoVintObject from "./object.ts";
import InnoVintAccessData from "./access.ts";
import { InnoVintWeightOrVolume } from "./unit.ts";

type InnoVintLotColor = "red" | "white" | "rose" | "orange";
type InnoVintLotStyle = "STILL" | "SPARKLING";
type InnoVintLotType =
  | "BULK"
  | "CASE_GOODS"
  | "CONCENTRATE"
  | "CULTURE"
  | "FRUIT"
  | "JUICE_WINE";
type InnoVintLotTaxClass =
  | "TC_UNDECLARED"
  | "TC_UNCRUSHED_FRUIT"
  | "TC_FERMENTING_JUICE"
  | "TC_SWEETENING_JUICE"
  | "TC_LESS_THAN_14"
  | "TC_14_TO_21"
  | "TC_LESS_THAN_16"
  | "TC_16_TO_21"
  | "TC_21_TO_24"
  | "TC_ARTIFICIALLY_CARBONATED"
  | "TC_SPARKLING"
  | "TC_SPARKLING_BULK_PROCESSED"
  | "TC_HARD_CIDER"
  | "TC_BRANDY_OR_DISTILLED_SPIRIT"
  | "TC_VERMOUTH"
  | "TC_NON_LESS_THAN_14"
  | "TC_NON_14_TO_21"
  | "TC_DISTILLED_MATERIAL"
  | "TC_VINEGAR_STOCK"
  | "TC_CONCENTRATE"
  | "TC_DISTILLED_AT_160_OR_UNDER"
  | "TC_DISTILLED_AT_OVER_160"
  | "TC_BRANDY_DISTILLED_AT_170_OR_UNDER"
  | "TC_BRANDY_DISTILLED_AT_OVER_170"
  | "TC_VODKA"
  | "TC_GIN"
  | "TC_RUM"
  | "TC_MASH";
type InnoVintLotStage =
  | "COLD_SOAK"
  | "ML"
  | "BLENDED"
  | "FERMENTING"
  | "PRE_BOTTLING_STABILIZATION"
  | "AGING"
  | "PROCESSED"
  | "BOTTLED"
  | "PLANNED"
  | "RECEIVED"
  | "SETTLING"
  | "EXTENDED_MACERATION"
  | "EN_TIRAGE"
  | "RIDDLING"
  | "SHINER"
  | "UNFINISHED"
  | "PRE_RELEASE"
  | "AVAILABLE_FOR_ORDER"
  | "ALLOCATED"
  | "SHIPPED_OUT"
  | "TAXPAID";

export default interface InnoVintLot extends InnoVintObject {
  tags: string[];
  access: InnoVintAccessData;
  bondId: string;
  bottlesOnHand: {
    cases: number;
    bottles: number;
  };
  code: string;
  color: InnoVintLotColor;
  fruitWeight: InnoVintWeightOrVolume;
  lotStyle: InnoVintLotStyle;
  lotType: InnoVintLotType;
  taxClass: InnoVintLotTaxClass;
  volume: InnoVintWeightOrVolume;
  weight: InnoVintWeightOrVolume;
  archived: boolean;
  expectedYield: number;
  name: string;
  stage: InnoVintLotStage;
}
