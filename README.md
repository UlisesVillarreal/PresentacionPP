# Presentación Temple Estetique

Presentación web local (reveal.js + Vite) para Práctica Profesional II (final).

## Uso

Requisito: tener instalado [Node.js](https://nodejs.org) en su versión LTS actual
(como mínimo 20.19 o 22.12). Para ver la versión instalada: `node -v`.

La primera vez (requiere internet):

```powershell
npm install
```

Para presentar o editar:

```powershell
npm run dev
```

Abrir <http://localhost:4387>. Para cerrar el servidor: `Ctrl+C`.

## Controles

| Tecla | Acción |
|---|---|
| Flechas o barra espaciadora | Avanzar y retroceder |
| `F` | Pantalla completa (`Esc` para salir) |
| `S` | Vista del presentador con notas y reloj (permitir la ventana emergente) |
| `Esc` | Vista general de las diapositivas |
| `B` | Pantalla en negro |

Exportar a PDF: abrir <http://localhost:4387/?print-pdf> en Chrome o Edge,
imprimir con "Guardar como PDF", márgenes "Ninguno" y "Gráficos de fondo" activado.

## Dónde editar

| Archivo | Contenido |
|---|---|
| `src/slides/*.html` | Texto de cada diapositiva |
| `src/styles.css` | Colores, tamaños y posiciones |
| `src/main.js` | Orden de las diapositivas y botones de navegación |
| `public/logo.png` | Logo |

Para agregar una diapositiva, crear su archivo en `src/slides/`, importarlo en
`src/main.js` y sumarlo a la lista `slides`. Las notas del presentador se escriben
con `<aside class="notes">...</aside>` dentro de la `<section>`.
