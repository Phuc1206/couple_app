import { defineConfig } from "vite";
import path from "node:path";
import type { PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins: PluginOption[] = [react(), tailwindcss()];

  if (mode !== "web") {
    const { default: electron } = await import("vite-plugin-electron/simple");
    plugins.push(
      electron({
        main: {
          entry: "electron/main.ts"
        },
        preload: {
          input: path.join(__dirname, "electron/preload.ts")
        },
        renderer:
          process.env.NODE_ENV === "test"
            ? undefined
            : {}
      })
    );
  }

  return {
    base: mode === "web" ? "/couple_app/" : undefined,
    plugins,
    build: {
      sourcemap: false
    }
  };
});
