# innovint-client

A lightweight API client for [InnoVint](https://www.innovint.us/), a winery operating system.

## Features

- Typed API responses for common objects like lots, vessels, analyses, and additions
- Additional helper methods that build on the v1 API (e.g. lot code search)
- Automatic pagination handling
- Simple, minimal surface area (no extra dependencies at runtime)
- Works with ESM and TypeScript

## Installation

```bash
npm install innovint-client
```

## Quick start

```ts
import { InnoVintClientV1 } from "innovint-client";

const client = new InnoVintClientV1({
  accessToken: process.env.INNOVINT_ACCESS_TOKEN ?? "",
  wineryId: process.env.INNOVINT_WINERY_ID ?? "",
});

const vessels = await client.getVessels({ archived: false });
const lots = await client.getLots({ codeIn: "LOT-123" });
const analyses = await client.getAnalyses();
```

## API

All methods are available on `InnoVintClientV1` and return typed results.

### Vessels

- `getVessels(params?)`
- `getVessel(id)`
- `getVesselByCode(code)`
- `getVesselsByLotCode(lotCode)`
- `getVesselsByOwner(ownerName, params?)`

### Lots

- `getLots(params?)`
- `getLot(id)`
- `getLotByCode(code)`
- `getLotsByOwner(ownerName, params?)`

### Actions

- `getAnalyses(params?)` (returns flattened analysis records from actions)
- `getAdditionActions(params?)`

### Errors

- `InnoVintException` is thrown for API errors.
- `InnoVintNotFoundException` is thrown when a `get*ByCode` lookup has no match.

## Development

```bash
npm run dev
npm run build
npm run test
npm run typecheck
npm run lint
npm run format
```
