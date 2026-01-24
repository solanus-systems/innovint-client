import { describe, test, expect } from "vitest";
import { InnoVintClientV1 } from "../src/index.js";

describe("lots", () => {
  const accessToken = "my-access-token";
  const wineryId = "my-winery";
  const client = new InnoVintClientV1({ accessToken, wineryId });

  test("get lot", async () => {
    const lot = await client.getLot("lot_123");
    expect(lot.id).toMatch(/lot_\w+/);
  });

  test("list lots", async () => {
    const lots = await client.getLots();
    expect(lots.length).toBeGreaterThan(0);
  });

  test("get lot by code", async () => {
    const lot = await client.getLotByCode("QU23ABCD");
    expect(lot.code).to.be.a("string");
  });
});
