import { InnoVintRequestParams } from "../request.ts";
import {
  InnoVintListResponse,
  InnoVintErrorResponse,
  InnoVintData,
} from "../response.ts";
import { InnoVintException } from "../exception.ts";

// Base class for InnoVint API clients
export default abstract class InnoVintClientBase {
  protected readonly baseUrl: string = ""; // Override in subclasses
  protected readonly accessToken: string; // InnoVint PAT
  protected readonly wineryId: string; // InnoVint Winery ID

  // Make a new API client for a winery; accessToken and wineryId are required
  constructor({
    accessToken,
    wineryId,
  }: {
    accessToken: string;
    wineryId: string;
  }) {
    if (!accessToken) throw new Error("Access token is required");
    if (!wineryId) throw new Error("Winery ID is required");

    this.accessToken = accessToken;
    this.wineryId = wineryId;
  }

  // Make an HTTP GET to a url using our token and parse the JSON response
  protected async authenticatedGet<T>(
    url: string,
  ): Promise<
    InnoVintListResponse<T> | InnoVintData<T> | InnoVintErrorResponse
  > {
    const response = await fetch(url, {
      method: "get",
      headers: {
        Authorization: `Access-Token ${this.accessToken}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const errorResponse = (await response.json()) as InnoVintErrorResponse;
      throw new InnoVintException(
        "InnoVint API request failed",
        errorResponse.errors,
      );
    }

    return (await response.json()) as InnoVintListResponse<T> | InnoVintData<T>;
  }

  // Convert an endpoint and some GET params into a full URL
  protected pathToUrl(path: string, params: InnoVintRequestParams = {}) {
    return `${this.baseUrl}/wineries/${this.wineryId}/${path}?${this.paramsToQuery(params)}`;
  }

  // Generate a querystring like 'a=b&c=d' from an object's keys and values
  protected paramsToQuery(params: object) {
    return Object.entries(params)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&");
  }

  // Make a list request and return the data for all items
  protected async paginatedGet<T, R extends InnoVintRequestParams>(
    path: string,
    params: R = {} as R,
  ) {
    // Ask for the max items per page (200), unless we specified something else
    params.limit = params.limit || 200;

    // Get the first response and check if there are more pages
    let results: T[] = [];
    let nextPageUrl;
    let response = (await this.authenticatedGet<T>(
      this.pathToUrl(path, params),
    )) as InnoVintListResponse<T>;
    results = this.getResultData(response);
    if (response.pagination) nextPageUrl = response.pagination.next;

    // As long as there are more pages, keep visiting them and adding their results
    while (nextPageUrl) {
      response = (await this.authenticatedGet<T>(
        nextPageUrl,
      )) as InnoVintListResponse<T>;
      results = results.concat(this.getResultData(response));
      if (response.pagination) nextPageUrl = response.pagination.next;
    }

    // return all the collected results at the end
    return results;
  }

  // Fetch the data for each item from the list response
  protected getResultData<T>(response: InnoVintListResponse<T>): T[] {
    return response.results.map((item) => item.data);
  }

  // Make a request for a single item and return just that item's data
  protected async singleGet<T>(path: string, id: string) {
    const response = (await this.authenticatedGet<T>(
      this.pathToUrl(`${path}/${id}`),
    )) as InnoVintData<T>;
    return response.data;
  }
}
