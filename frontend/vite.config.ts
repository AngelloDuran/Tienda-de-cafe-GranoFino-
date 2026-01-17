// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 🚨 CORRECCIÓN CRÍTICA: Añade la propiedad 'base' con el nombre de tu repositorio
  base: '/GranoFino/', 
  // Asegúrate de que NO HAY ninguna sección 'css: {}' o importaciones de 'tailwindcss' o 'autoprefixer'
});