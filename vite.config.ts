/// <reference types="vitest/config" />
import { resolve } from "path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "innovint-client",
      // the proper extensions will be added
      fileName: "innovint-client",
    },
    emptyOutDir: true,
    sourcemap: true,
  },
  plugins: [dts()],
  test: {
    setupFiles: ["./test/vitest.setup.ts"],
  },
});
