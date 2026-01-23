export interface InnoVintData<T> {
  data: T;
  relationships: object;
}

export interface InnoVintListResponse<T> {
  pagination: {
    count: number;
    next?: string;
    previous?: string;
  };
  results: InnoVintData<T>[];
}

export interface InnoVintError {
  code: string;
  details: string;
  metadata: object;
}

export interface InnoVintErrorResponse {
  errors: InnoVintError[];
}
