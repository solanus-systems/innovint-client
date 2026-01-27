import InnoVintClientBase from "./base.ts";
import {
  InnoVintVesselsRequestParams,
  InnoVintLotsRequestParams,
  InnoVintActionsRequestParams,
} from "../request.ts";
import InnoVintLot from "../data/lot.ts";
import InnoVintVessel from "../data/vessel.ts";
import {
  InnoVintAnalysisAction,
  InnoVintAnalysis,
} from "../data/action/analysis.ts";
import { InnoVintNotFoundException } from "../exception.ts";
import { InnoVintAdditionAction } from "../data/action/addition.ts";

// The public v1 InnoVint API
export default class InnoVintClientV1 extends InnoVintClientBase {
  protected readonly baseUrl = "https://sutter.innovint.us/api/v1";

  // Get all vessels with optional filtering params
  // By default, do not return archived vessels
  async getVessels(
    params: InnoVintVesselsRequestParams = {},
  ): Promise<InnoVintVessel[]> {
    const defaultParams = { archived: false };
    return await this.paginatedGet<
      InnoVintVessel,
      InnoVintVesselsRequestParams
    >("vessels", { ...defaultParams, ...params });
  }

  // Get a vessel by its ID
  async getVessel(id: string): Promise<InnoVintVessel> {
    return await this.singleGet<InnoVintVessel>("vessels", id);
  }

  // Get the first vessel with the given code; throw an error if not found
  async getVesselByCode(code: string): Promise<InnoVintVessel> {
    const vessels = await this.paginatedGet<
      InnoVintVessel,
      InnoVintVesselsRequestParams
    >("vessels", { codeIn: code });
    const result = vessels[0];
    if (!result)
      throw new InnoVintNotFoundException(`Vessel code not found: ${code}`);
    return result;
  }

  // Get all vessels for a given lot code
  // First fetch the lot to get its ID, then fetch vessels by lot ID
  async getVesselsByLotCode(lotCode: string): Promise<InnoVintVessel[]> {
    const lot = await this.getLotByCode(lotCode);
    return await this.paginatedGet<
      InnoVintVessel,
      InnoVintVesselsRequestParams
    >("vessels", { lotIn: lot.id });
  }

  // Get vessels matching params that belong to a given owner
  async getVesselsByOwner(
    ownerName: string,
    params: InnoVintVesselsRequestParams = {},
  ): Promise<InnoVintVessel[]> {
    const allVessels = await this.getVessels(params);
    return allVessels.filter((vessel) =>
      vessel.access.ownerTags.some((tag) => tag.name === ownerName),
    );
  }

  // Get all lots with optional filtering params
  async getLots(
    params: InnoVintLotsRequestParams = {},
  ): Promise<InnoVintLot[]> {
    const defaultParams = { archived: false };
    return await this.paginatedGet<InnoVintLot, InnoVintLotsRequestParams>(
      "lots",
      { ...defaultParams, ...params },
    );
  }

  // Get lots matching params that belong to a given owner
  async getLotsByOwner(
    ownerName: string,
    params: InnoVintLotsRequestParams = {},
  ): Promise<InnoVintLot[]> {
    const allLots = await this.getLots(params);
    return allLots.filter((lot) =>
      lot.access.ownerTags.some((tag) => tag.name === ownerName),
    );
  }

  // Get a lot by its ID
  async getLot(id: string): Promise<InnoVintLot> {
    return await this.singleGet<InnoVintLot>("lots", id);
  }

  // Get the first lot with the given code; throw an error if not found
  async getLotByCode(code: string): Promise<InnoVintLot> {
    const lots = await this.paginatedGet<
      InnoVintLot,
      InnoVintLotsRequestParams
    >("lots", { codeIn: code });
    const result = lots[0];
    if (!result)
      throw new InnoVintNotFoundException(`Lot code not found: ${code}`);
    return result;
  }

  // Get all analysis data (flattening if multiple per action)
  // By default, ignore deleted and sort with most recent effective first
  async getAnalyses(
    params: InnoVintActionsRequestParams = {},
  ): Promise<InnoVintAnalysis[]> {
    const defaultParams = {
      state: "ACTIVE,EDITED",
      sortBy: "-effectiveAt" as const,
    };
    const actions = await this.paginatedGet<
      InnoVintAnalysisAction,
      InnoVintActionsRequestParams
    >("actions/analysisActions", {
      ...defaultParams,
      ...params,
    });
    return actions.flatMap((action) => action.analyses);
  }

  // Get all addition actions
  // By default, ignore deleted and sort with most recent effective first
  async getAdditionActions(
    params: InnoVintActionsRequestParams = {},
  ): Promise<InnoVintAdditionAction[]> {
    const defaultParams = {
      state: "ACTIVE,EDITED",
      sortBy: "-effectiveAt" as const,
    };
    return await this.paginatedGet<
      InnoVintAdditionAction,
      InnoVintActionsRequestParams
    >("additionActions", {
      ...defaultParams,
      ...params,
    });
  }
}
