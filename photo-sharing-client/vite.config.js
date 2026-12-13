import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    proxy: {
      "/user": "http://localhost:8081",
      "/admin": "http://localhost:8081",
      "/photosOfUser": "http://localhost:8081",
      "/photos": "http://localhost:8081",
      "/commentsOfPhoto": "http://localhost:8081",
      "/images": "http://localhost:8081",
    },
  },
});