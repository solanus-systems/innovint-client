import { InnoVintError } from "./response.ts";

export class InnoVintException extends Error {
  errors: InnoVintError[];

  constructor(message: string, errors: InnoVintError[]) {
    super(message);
    this.name = "InnoVintException";
    this.errors = errors;
  }
}

export class InnoVintNotFoundException extends InnoVintException {
  constructor(message: string) {
    super(message, []);
    this.name = "InnoVintNotFoundException";
  }
}
