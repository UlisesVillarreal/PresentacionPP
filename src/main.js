import Reveal from 'reveal.js';
import Notes from 'reveal.js/plugin/notes';
import 'reveal.js/reveal.css';
import './styles.css';

// Orden de las diapositivas. "nav" es el texto del botón de la barra inferior.
import inicio from './slides/01-inicio.html?raw';
import organizacion from './slides/02-organizacion.html?raw';
import solucion from './slides/03-solucion.html?raw';
import alcance from './slides/04-alcance.html?raw';
import stack from './slides/05-stack.html?raw';
import cierre from './slides/06-cierre.html?raw';

const slides = [
  { nav: 'Inicio', html: inicio },
  { nav: 'Organización', html: organizacion },
  { nav: 'Solución', html: solucion },
  { nav: 'Alcance', html: alcance },
  { nav: 'Stack', html: stack },
  { nav: 'Cierre', html: cierre },
];

// Íconos: los de Lucide más los propios de src/icons.
const lucide = import.meta.glob(
  '/node_modules/lucide-static/icons/{users,clock,clipboard-list,circle-percent,crown,graduation-cap,table,triangle-alert,file-text,hourglass,book-open,scissors,monitor,code-xml,database,history,check,x,eye-closed}.svg',
  { query: '?raw', import: 'default', eager: true },
);
const custom = import.meta.glob('./icons/*.svg', { query: '?raw', import: 'default', eager: true });
const icons = Object.fromEntries(
  Object.entries({ ...lucide, ...custom }).map(([path, svg]) => [path.split('/').pop().slice(0, -4), svg]),
);

// Curvas doradas de las esquinas.
const curve = (className) => `
  <svg class="curve ${className}" viewBox="0 0 340 180" aria-hidden="true">
    <path class="curve-soft" d="M0 0 C150 12 270 70 340 180 L340 0 Z" />
    <path class="curve-strong" d="M96 0 C200 18 285 55 340 120 L340 0 Z" />
  </svg>`;

const header = (title) => `
  <header class="header">
    <img class="header-logo" src="./logo.png" alt="Logo de Temple Estetique" />
    <p class="header-kicker">TEMPLE ESTETIQUE</p>
    <h2>${title}</h2>
  </header>`;

const nav = (current) => `
  <nav class="nav">
    ${slides.map((s, i) => `<a href="#/${i}" class="${i === current ? 'active' : ''}">${s.nav}</a>`).join('')}
  </nav>
  <span class="page">${current + 1}</span>`;

const container = document.querySelector('.slides');
container.innerHTML = slides.map((s) => s.html).join('');

container.querySelectorAll(':scope > section').forEach((section, i) => {
  const { title } = section.dataset;
  if (title) {
    section.insertAdjacentHTML('afterbegin', curve('top-right') + curve('bottom-left') + header(title));
    section.insertAdjacentHTML('beforeend', nav(i));
  }
});

container.querySelectorAll('[data-icon]').forEach((el) => {
  el.innerHTML = icons[el.dataset.icon] ?? '';
});

// El fondo cubre toda la ventana, sea cual sea su proporción.
container.querySelectorAll(':scope > section').forEach((section) => {
  section.dataset.backgroundGradient = 'linear-gradient(#fff 18%, #fef5e2)';
});

const deck = new Reveal({
  width: 1240,
  height: 697,
  margin: 0,
  center: false,
  hash: true,
  controls: false,
  progress: true,
  transition: 'fade',
  pdfSeparateFragments: false, // una sola página por diapositiva en el PDF
  plugins: [Notes],
});

// Las curvas pasan al fondo para quedar en las esquinas reales de la pantalla.
const moveCurves = () => {
  deck.getSlides().forEach((slide) => {
    const background = deck.getSlideBackground(slide);
    background?.append(...slide.querySelectorAll(':scope > .curve, :scope > .cover-curve'));
  });
};

// Las curvas crecen en la misma proporción que el contenido.
const syncScale = () => {
  document.documentElement.style.setProperty('--scale', deck.getScale());
};

// El equipo hace el efecto de agrandarse solo la primera vez que aparece.
deck.on('fragmentshown', ({ fragment }) => {
  if (!fragment.classList.contains('team-block') || fragment.dataset.shown) return;
  fragment.dataset.shown = 'true';
  fragment.classList.add('pop');
  setTimeout(() => fragment.classList.remove('pop'), 3000);
});

// Los números con data-count suben desde cero cuando aparece su bloque.
deck.on('fragmentshown', ({ fragment }) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  fragment.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    let value = 0;
    el.textContent = value;
    clearInterval(el.timer);
    el.timer = setInterval(() => {
      value += 1;
      el.textContent = value;
      if (value >= target) clearInterval(el.timer);
    }, 1200 / target);
  });
});

deck.on('resize', syncScale);
deck.on('pdf-ready', moveCurves);
deck.initialize().then(() => {
  if (!deck.isPrintView()) moveCurves();
  syncScale();
});
