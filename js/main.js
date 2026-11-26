/* main.js : le graphique et ses interactions
   Niveau 1 : infobulle, légende, clic sur une année
   Niveau 2 : boutons d'aliment et curseur */

/* 1. Couleurs et état */
// Les couleurs du graphique
// (Chart.js dessine dans un canvas, il ne lit pas le CSS)
const COLORS = {
  poorest: '#C70000',              // rouge : les plus pauvres
  richest: '#052962',              // bleu marine : les plus riches
  all: '#8A8A8A',                  // gris : tous les ménages
  ink: '#121212',                  // texte presque noir
  grid: '#E5E5E5',                 // lignes de la grille
  band: 'rgba(5, 41, 98, 0.07)',   // bande COVID
  gap: 'rgba(199, 0, 0, 0.10)'     // zone entre les deux courbes
};

// Ce qui change sur la page
// Toutes les fonctions lisent cette boîte
const state = {
  food: 'fruit',                 // aliment affiché
  selected: YEARS.length - 1,    // année choisie (au départ la dernière)
  start: 0                       // première année affichée
};

/* 2. Petites fonctions */
// Écrit un nombre avec son unité
// ex. 1091.24 devient "1,091 g"
function formatValue(value) {
  const meta = FOODS[state.food];                   // infos de l'aliment affiché
  const number = value.toLocaleString('en-GB', {    // virgule des milliers à l'anglaise
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals
  });
  return meta.unit === '£' ? '£' + number : number + ' ' + meta.unit;   // £ devant, g ou ml derrière
}

// Met les données dans les 3 courbes
// (change permet de couper les courbes pendant Play the story)
function setSeries(change = (values) => values) {
  const data = FOODS[state.food];
  chart.data.datasets[0].data = change(data.poorest);   // courbe 0 : plus pauvres
  chart.data.datasets[1].data = change(data.richest);   // courbe 1 : plus riches
  chart.data.datasets[2].data = change(data.all);       // courbe 2 : tous les ménages
}

/* 3. Dessins en plus sur le graphique */
// Un plugin = du dessin en plus que Chart.js lance pendant qu'il dessine

// Repères COVID (bande) et Ukraine (ligne)
const markersPlugin = {
  id: 'markers',
  beforeDatasetsDraw(chart) {                    // dessiné avant les courbes, donc dessous
    const { ctx, chartArea, scales } = chart;    // ctx = le pinceau, chartArea = la zone du graphique
    const half = (scales.x.getPixelForValue(1) - scales.x.getPixelForValue(0)) / 2;   // demi-largeur d'une année
    const mobile = chartArea.width < 480;        // sur mobile, étiquettes décalées
    ctx.save();                                  // on garde les réglages du pinceau
    ctx.font = '600 13px Archivo, Arial, sans-serif';
    ctx.fillStyle = COLORS.ink;
    ctx.strokeStyle = COLORS.ink;
    ctx.textAlign = mobile ? 'right' : 'center';
    MARKERS.forEach((marker) => {
      const x = scales.x.getPixelForValue(marker.index);   // année vers position en pixels
      if (x < chartArea.left) return;       // repère caché par le curseur
      const band = marker.type === 'band';
      if (band) {
        // une bande de couleur pour la COVID
        ctx.fillStyle = COLORS.band;
        ctx.fillRect(x - half, chartArea.top, half * 2, chartArea.height);
        ctx.fillStyle = COLORS.ink;
      } else {
        // une ligne en pointillés pour l'Ukraine
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(x, chartArea.top);
        ctx.lineTo(x, chartArea.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      // le nom du repère au-dessus du graphique
      if (mobile) ctx.fillText(marker.label, band ? x + half : x + 4, chartArea.top - (band ? 22 : 6));
      else ctx.fillText(marker.label, x, chartArea.top - 8);
    });
    ctx.restore();                               // on remet les réglages du pinceau
  }
};

// Ligne verticale sous la souris
const crosshairPlugin = {
  id: 'crosshair',
  afterDatasetsDraw(chart) {                     // dessiné après les courbes, donc dessus
    const active = chart.tooltip.getActiveElements();   // les points survolés
    if (active.length === 0) return;             // rien de survolé : on ne dessine rien
    const { ctx, chartArea } = chart;
    ctx.save();
    ctx.strokeStyle = COLORS.ink;
    ctx.beginPath();
    ctx.moveTo(active[0].element.x, chartArea.top);      // du haut...
    ctx.lineTo(active[0].element.x, chartArea.bottom);   // ...jusqu'en bas
    ctx.stroke();
    ctx.restore();
  }
};

/* 4. Le graphique */
// Réglages par défaut pour tous les textes du graphique
Chart.defaults.font.family = 'Archivo, Arial, sans-serif';
Chart.defaults.font.size = 13;
Chart.defaults.color = '#545454';

const canvas = document.getElementById('food-chart');   // la balise <canvas> du HTML

// new Chart crée le graphique dans le canvas
const chart = new Chart(canvas, {
  type: 'line',                // graphique en courbes
  data: {
    labels: YEARS,             // les années en bas
    datasets: [
      // pauvres : rouge en pointillés
      { label: 'Poorest fifth', data: FOODS.fruit.poorest, borderColor: COLORS.poorest, backgroundColor: COLORS.poorest, borderDash: [8, 6], borderWidth: 3 },
      // riches : marine, et on colore l'écart avec la courbe 0
      { label: 'Richest fifth', data: FOODS.fruit.richest, borderColor: COLORS.richest, backgroundColor: COLORS.richest, borderWidth: 3, fill: { target: 0, above: COLORS.gap, below: COLORS.gap } },
      // tous les ménages : cachée au départ
      { label: 'All households', data: FOODS.fruit.all, borderColor: COLORS.all, backgroundColor: COLORS.all, borderWidth: 2, hidden: true }
    ]
  },
  plugins: [markersPlugin, crosshairPlugin],   // nos deux dessins en plus
  options: {
    maintainAspectRatio: false,                // le graphique prend la hauteur du CSS
    layout: { padding: { top: 36 } },          // place pour les repères
    elements: {
      line: { cubicInterpolationMode: 'monotone', borderCapStyle: 'round' },   // courbes arrondies
      // gros point seulement sur l'année choisie
      point: { radius: (context) => (context.dataIndex === state.selected ? 7 : 0), hoverRadius: 6, hitRadius: 12, borderColor: '#FFFFFF', borderWidth: 2 }
    },
    // Niveau 1 : infobulle sur toutes les courbes de l'année survolée
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },              // on utilise notre propre légende
      tooltip: {
        backgroundColor: COLORS.ink,
        padding: 12,
        boxPadding: 4,   // espace entre le carré de couleur et le texte
        callbacks: {
          // une ligne par courbe, ex. "Poorest fifth: 881 g"
          label: (item) => `${item.dataset.label}: ${formatValue(item.parsed.y)}`,
          // en bas : combien de fois plus pour les riches
          footer: (items) => {
            const poorest = items.find((item) => item.datasetIndex === 0);
            const richest = items.find((item) => item.datasetIndex === 1);
            if (!poorest || !richest) return '';   // une courbe cachée : pas de calcul
            return `Richest vs poorest: ×${(richest.parsed.y / poorest.parsed.y).toFixed(2)}`;
          }
        }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkipPadding: 16 } },   // années à plat, sans grille
      y: {
        grid: { color: COLORS.grid },
        border: { display: false },
        ticks: { callback: (value) => (FOODS[state.food].unit === '£' ? '£' + value : formatValue(value)) }  // pas de centimes
      }
    },
    // Niveau 1 : clic sur une année
    onClick: (event) => {
      const points = chart.getElementsAtEventForMode(event, 'index', { intersect: false }, true);   // l'année sous la souris
      if (points.length > 0) selectYear(points[0].index);
    }
  }
});

/* 5. Niveau 1 : légende cliquable */
// Cliquer sur la légende cache ou montre une courbe
document.querySelectorAll('.legend__item').forEach((button) => {
  button.addEventListener('click', () => {
    const index = Number(button.dataset.series);       // numéro de la courbe (data-series du HTML)
    const visible = !chart.isDatasetVisible(index);    // l'inverse de maintenant
    chart.setDatasetVisibility(index, visible);
    chart.update();                                    // on redessine
    button.setAttribute('aria-pressed', String(visible));   // bouton enfoncé ou non
  });
});

/* 6. Panneau de l'année */
// Remplit le panneau "Selected year"
function updatePanel() {
  const index = state.selected;
  const data = FOODS[state.food];
  const poorest = data.poorest[index];
  const richest = data.richest[index];
  const percent = Math.round(Math.abs(richest / poorest - 1) * 100);   // écart en %
  const verb = state.food === 'spend' ? 'spend' : 'buy';               // dépense ou achète

  // On écrit dans les balises du panneau
  document.getElementById('panel-year').textContent = YEARS[index];
  document.getElementById('panel-richest').textContent = formatValue(richest);
  document.getElementById('panel-poorest').textContent = formatValue(poorest);
  document.getElementById('panel-gap').textContent = percent === 0
    ? 'Gap: rich and poor are level'
    : `Gap: the ${richest > poorest ? 'richest' : 'poorest'} ${verb} ${percent}% more`;
  // la note de contexte si l'année en a une (EVENTS dans data.js)
  document.getElementById('panel-note').textContent = EVENTS[YEARS[index]] || 'Click another point on the chart to compare years.';

  // Prévient animations.js (animation GSAP du panneau)
  document.getElementById('year-panel').dispatchEvent(new CustomEvent('yearchange'));
}

// Choisit une année
function selectYear(index) {
  state.selected = index;
  updatePanel();
  chart.update('none');   // redessine sans animation
}

// Les flèches du clavier changent l'année
canvas.setAttribute('tabindex', '0');   // le graphique peut recevoir le clavier
canvas.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' && state.selected > state.start) selectYear(state.selected - 1);       // année d'avant
  if (event.key === 'ArrowRight' && state.selected < YEARS.length - 1) selectYear(state.selected + 1); // année d'après
});

selectYear(state.selected);   // au départ : dernière année

/* 7. Niveau 2 : boutons d'aliment */
const foodButtons = document.querySelectorAll('.pill[data-food]');   // tous les boutons d'aliment

foodButtons.forEach((button) => {
  button.addEventListener('click', () => {
    state.food = button.dataset.food;   // ex. "fish" (data-food du HTML)
    const data = FOODS[state.food];
    setSeries();                        // nouvelles données dans les courbes
    chart.update();                     // Chart.js anime le changement

    // nouveaux titres et nouvelle description du graphique
    document.getElementById('chart-title').textContent = data.title;
    document.getElementById('chart-subtitle').textContent = data.subtitle;
    canvas.setAttribute('aria-label', `Line chart. ${data.subtitle}. Poorest and richest fifth of UK households.`);
    updatePanel();

    // un seul bouton actif
    foodButtons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
  });
});

/* 8. Niveau 2 : curseur de période */
const period = document.getElementById('period');   // le curseur "Start year"

// "input" : à chaque mouvement du curseur
period.addEventListener('input', () => {
  state.start = Number(period.value);         // position du curseur = première année
  chart.options.scales.x.min = state.start;   // nouvelle première année
  document.getElementById('period-output').textContent = `${YEARS[state.start]} to ${YEARS[YEARS.length - 1]}`;
  if (state.selected < state.start) state.selected = YEARS.length - 1;   // année sortie : on prend la dernière
  updatePanel();
  chart.update();
});
