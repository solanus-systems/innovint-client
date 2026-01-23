import InnoVintObject from "../object.ts";

type InnoVintActionType =
  | "ADDITION"
  | "ANALYSIS"
  | "BARREL_DOWN"
  | "BATCH_ADJUSTMENT"
  | "BLEED"
  | "DRAIN"
  | "BLEND"
  | "BOTTLE"
  | "BOTTLING_EN_TIRAGE"
  | "DISTILLATION"
  | "COST_ITEM"
  | "CREATE_LOT"
  | "CREATE_VESSELS"
  | "DRAIN_AND_PRESS"
  | "DISGORGE_DOSAGE_PACKAGE"
  | "FILTER"
  | "FRUIT_WEIGHT_CHANGE"
  | "LOT_TAX_CLASS_CHANGE"
  | "PROCESS_FRUIT_TO_VOLUME"
  | "PROCESS_FRUIT_TO_WEIGHT"
  | "PULL_SAMPLE"
  | "RACK"
  | "RACK_AND_RETURN"
  | "RECEIVE_DRY_GOOD"
  | "RECEIVE_FRUIT"
  | "TOPPING"
  | "TOP_OFF"
  | "TRANSFER"
  | "TRANSFER_INTER_FACILITY"
  | "TRANSFER_VOLUME_TO_WEIGHT"
  | "UPDATE_LOT"
  | "CUSTOM"
  | "VOLUME_CHANGE"
  | "WATER_ADD"
  | "WEIGHT_CHANGE"
  | "WEIGHT_TRANSFER"
  | "MAKEUP_CHANGE";

export default interface InnoVintAction extends InnoVintObject {
  actionType: InnoVintActionType;
  applied: boolean;
  deleted: boolean;
  effectiveAt: string; // ISO date string
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  referenceNumber: string; // UUID
}
