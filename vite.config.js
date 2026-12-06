import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import codolioHandler from "./api/codolio.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  if (!process.env.CODOLIO_TOKEN && env.CODOLIO_TOKEN) {
    process.env.CODOLIO_TOKEN = env.CODOLIO_TOKEN;
  }

  return {
    plugins: [
      react(),
      {
        name: "codolio-local-api",
        configureServer(server) {
          server.middlewares.use("/api/codolio", (req, res) => {
            codolioHandler(req, res).catch(error => {
              server.config.logger.error(error);
              if (!res.headersSent) {
                res.statusCode = 500;
                res.setHeader("Content-Type", "application/json; charset=utf-8");
                res.end(JSON.stringify({ error: "Could not load Codolio stats." }));
              }
            });
          });
        },
      },
    ],
  };
});
