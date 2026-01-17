/// <reference types="vite/client" />

// Agrega la definición para módulos CSS
declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}

// Definición de tipos de entorno (ver corrección 2)
interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_API_KEY: string;
  // Añade cualquier otra variable VITE_... que uses aquí
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
