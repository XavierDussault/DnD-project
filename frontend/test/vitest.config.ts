import { defineConfig } from "vitest/config";
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    clearMocks: true,
    coverage: {
      include: [
        "*/hooks/**",
        "**/helper.ts",
        "**/pages/**/hooks",
        "**/pages/**/utils",
        "**/*Guard.tsx",
      ],
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("../src", import.meta.url)),
      "~dtos": fileURLToPath(new URL("../../dtos/src", import.meta.url)),
    },
  },
});
