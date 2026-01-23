// import InnoVintClientBase from "./base.ts";

// // The undocumented "internal" InnoVint API
// export default class InnoVintClientInternal extends InnoVintClientBase {
//   baseUrl = "https://sutter.innovint.us";

//   // internal API doesn't paginate or use the "results" key
//   getResults(response) {
//     return response;
//   }

//   // The internal API doesn't paginate or use the "results" key
//   getResultData<T>(response: InnoVintListResponse<T>): T[] {
//     return response;
//   }


//   // includes the additive name, which the v1 API doesn't
//   async getLotAdditionActions(
//     code: string,
//     params = {
//       actionTypes: "ADDITION,CUSTOM",
//       customNames: "Addition",
//       includeComponents: false,
//     },
//   ) {
//     return await this.getJson(`lots/${code}/actions`, params);
//   }

//   // get the date a lot was processed to weight, if any
//   async getLotProcessFruitToWeightDate(code: string) {
//     const processActions = Array.from(
//       await this.getJson(`lots/${code}/actions`, {
//         actionTypes: "PROCESS_FRUIT_TO_WEIGHT",
//         includeComponents: false,
//         size: 1,
//       }),
//     );
//     if (processActions.length) return new Date(processActions[0].effectiveAt);
//   }

//   // get all the unique additives for a lot
//   async getLotAdditives(code) {
//     const actions = await this.getLotAdditionActions(code);
//     const additives = actions.flatMap((action) =>
//       action.actionData.additives.map((additives) => additives.additive),
//     );
//     return Array.from(new Set(additives));
//   }
// }
