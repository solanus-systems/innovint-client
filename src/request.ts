export interface InnoVintRequestParams {
  limit?: number;
  offset?: number;
}

export interface InnoVintVesselsRequestParams extends InnoVintRequestParams {
  archived?: boolean;
  codeIn?: string;
  lotIn?: string;
  idIn?: string;
  q?: string;
}

export interface InnoVintLotsRequestParams extends InnoVintRequestParams {
  archived?: boolean;
  bondIn?: string;
  codeIn?: string;
  idIn?: string;
  q?: string;
  updatedAtAfter?: string;
  updatedAtBefore?: string;
}

type InnoVintActionsSort =
  | "-createdAt"
  | "-deletedAt"
  | "-effectiveAt"
  | "-id"
  | "-updatedAt"
  | "createdAt"
  | "deletedAt"
  | "effectiveAt"
  | "id"
  | "updatedAt";
type InnoVintActionState = "ACTIVE" | "DELETED" | "EDITED";

export interface InnoVintActionsRequestParams extends InnoVintRequestParams {
  createdAtAfter?: string;
  createdAtBefore?: string;
  deletedAtAfter?: string;
  deletedAtBefore?: string;
  effectiveAtAfter?: string;
  effectiveAtBefore?: string;
  updatedAtAfter?: string;
  updatedAtBefore?: string;
  id?: string;
  referenceNumber?: string;
  sort?: InnoVintActionsSort;
  state?: string; // comma-separated InnoVintActionState values
}
