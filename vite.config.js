import { readFileSync } from "node:fs";
import { join } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ command, isPreview }) => {
  const certDir =
    command === "serve" && !isPreview ? join(process.env.LOCALAPPDATA, "dev-certs") : undefined;
  return {
    plugins: [tailwindcss(), react()],
    server: {
      host: true,
      port: 8092,
      https: certDir && {
        cert: readFileSync(join(certDir, "dev-server.pem")),
        key: readFileSync(join(certDir, "dev-server-key.pem")),
      },
    },
  };
});
