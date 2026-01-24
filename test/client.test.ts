import { describe, test, expect } from "vitest";
import { InnoVintClientV1 } from "../src/index.js";

const accessToken = "my-access-token";
const wineryId = "my-winery";

describe("initialization", () => {
  test("can initialize client with access token and winery ID", () => {
    const client = new InnoVintClientV1({ accessToken, wineryId });
    expect(client).toBeInstanceOf(InnoVintClientV1);
  });

  test("throws error if access token is missing", () => {
    expect(() => {
      // @ts-ignore
      new InnoVintClientV1({ wineryId });
    }).toThrow();
  });

  test("throws error if winery ID is missing", () => {
    expect(() => {
      // @ts-ignore
      new InnoVintClientV1({ accessToken });
    }).toThrow();
  });
});

describe("list params", () => {
  const client = new InnoVintClientV1({ accessToken, wineryId });

  test("can pass limit and offset", async () => {
    const vessels = await client.getVessels({ limit: 10, offset: 5 });
    expect(vessels.length).toBeGreaterThan(0);
  });
});
