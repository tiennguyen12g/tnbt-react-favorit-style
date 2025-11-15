import { defineConfig } from "vite";
import path from "path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import dts from "vite-plugin-dts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      insertTypesEntry: true,
      include: ["src/**/*", "src/vite-env.d.ts"],
      exclude: [
        "src/**/*.test.ts", 
        "src/**/*.test.tsx", 
        "src/**/*Example.tsx", 
        "src/**/Test*.tsx",
        "src/Test.tsx",
        "src/App.tsx",
        "src/main.tsx",
        "src/components/ui/Test.tsx",
        "src/components/ui/TestToast.tsx",
        "src/components/ui/size-variants.tsx",
        "src/styles.ts",
      ],
      rollupTypes: true,
      tsconfigPath: "./tsconfig.app.json",
    }),
  ],
  build: {
    lib: {
      entry: {
        index: path.resolve(__dirname, "src/index.ts"),
        styles: path.resolve(__dirname, "src/styles.ts"),
      },
      name: "ReactFavoritStyle",
      formats: ["es"],
      fileName: (format, entryName) => {
        if (entryName === "styles") return "styles.js";
        return "index.js";
      },
    },
    cssCodeSplit: false,
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react-i18next",
        "i18next",
      ],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".css")) {
            return "index.css";
          }
          return assetInfo.name || "asset";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@tnbt-style-custom": path.resolve(__dirname, "./src/style_components/StyleComponents"),
    },
  },
});
