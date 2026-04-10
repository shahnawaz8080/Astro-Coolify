import { defineConfig } from "astro/config";
import node from "@astrojs/node";

export default defineConfig({
  output: "server", // REQUIRED for backend/server mode

  adapter: node({
    mode: "standalone", // best for Docker
  }),

  server: {
    host: true, // allows external access
  },
});
