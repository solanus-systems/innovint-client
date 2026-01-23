import InnoVintAction from "./action.ts";

type InnoVintAnalysisSource =
  | "IN-HOUSE"
  | "INNOVINT"
  | "ADMEO"
  | "ANTON_PAAR"
  | "BAKER"
  | "BARRELWISE"
  | "BEVTRAC"
  | "CLOUDSPEC"
  | "CV_WINE_LAB"
  | "CORE_ENOLOGY"
  | "CORNELL"
  | "ENOLOGIA_INTEGRAL"
  | "ERICA_ORR"
  | "ETS_MANUAL"
  | "FOSS"
  | "GENESYS"
  | "GROWER"
  | "ICV_OENOLOGICAL_LABORATORY"
  | "JH_WINE"
  | "LODI"
  | "MY_ENOLOGIST"
  | "ONAFIS"
  | "SENTIA"
  | "TANKNET"
  | "THERMOFISHER_SCIENTIFIC"
  | "VINQUIRY_MANUAL"
  | "VINSCI"
  | "VINWIZARD"
  | "WINELAB"
  | "WINEXRAY";

export interface InnoVintAnalysisAction extends InnoVintAction {
  actionType: "ANALYSIS";
  panelName: string;
  source: InnoVintAnalysisSource;
  analyses: InnoVintAnalysis[];
}

interface InnoVintAnalysisType {
  name: string;
  abbreviation?: string;
  slug?: string;
}

interface InnoVintAnalysisComponent {
  blockId: string; // 24-char alphanumeric
  vintage: number; // 4-digit year
}

interface InnoVintAnalysisUnit {
  name: string;
  unit: string;
}

export interface InnoVintAnalysis {
  id: string;
  analysisType: InnoVintAnalysisType;
  component?: InnoVintAnalysisComponent; // null for lot analyses
  recordedAt?: string; // ISO date string
  skipped: boolean;
  unit: InnoVintAnalysisUnit;
  value?: number;
  vesselId?: string; // null for component analyses; may be null for lot analyses
}
