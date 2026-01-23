import InnoVintAction from "./action.ts";

export interface InnoVintAdditionAction extends InnoVintAction {
  actionType: "ADDITION";
  additions: InnoVintAddition[];
  additives: InnoVintAdditive[];
}

interface InnoVintAdditive {
  additiveId: string; // UUID
  additionRateUnit: string;
  additionRateValue: number;
  instructions?: string;
  batches: InnoVintAdditionBatch[];
}

interface InnoVintAdditionBatch {
  batchId: string; // UUID
  amount: number;
  depleted: boolean;
}

interface InnoVintAddition {
  lotId: string; // UUID
  vesselId: string; // UUID
  additiveId: string; // UUID
  amount: number;
}
