# Sergio Orion (@Ori) — Portafolio Personal

Espacio personal y portafolio construido con **React 18** y **Vite 6**.

Reúne mis proyectos personales y universitarios, certificaciones en Linux / ciberseguridad / AWS / Java, trayectoria, bitácora de desarrollo (*Ori's Dev Diary*) y reproductor de audio persistente entre secciones.

## Comandos locales

```bash
# Servidor de desarrollo con recarga en vivo
npm run dev

# Compilar versión estática de producción en ./dist
npm run build

# Previsualizar el build compilado
npm run preview
```

## Publicar en GitHub Pages

El repositorio incluye el flujo automático en `.github/workflows/deploy.yml`:

1. En GitHub entra a **Settings → Pages**.
2. En **Build and deployment → Source**, elige **GitHub Actions**.
3. Cada `git push` a `main` compilará `dist/` con Vite y actualizará la página automáticamente.
