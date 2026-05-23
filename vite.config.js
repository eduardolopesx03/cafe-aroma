import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuracao do Vite com o plugin oficial do React.
export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // abre o navegador automaticamente ao rodar "npm run dev"
  },
});
