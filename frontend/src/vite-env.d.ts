/// <reference types="vite/client" />

// Allow importing CSS files as side‑effects
declare module '*.css' {
  const content: any;
  export default content;
}