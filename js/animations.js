/* les animations GSAP
   Niveau 3 : animation du panneau
   Niveau 4 : Play the story (GSAP pilote Chart.js) */

// Le visiteur a-t-il demandé moins d'animations dans son système ?
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const playButton = document.getElementById('play');   // le bouton Play the story
const progress = { year: 0 };   // le nombre que GSAP fait avancer (ex. 7.4)
let story = null;               // l'animation en cours (null = aucune)

/* 1. Niveau 3 : le panneau apparaît en fondu quand l'année change */
// main.js envoie le signal "yearchange", on l'écoute ici
document.getElementById('year-panel').addEventListener('yearchange', () => {
  if (reduceMotion || (story && !story.paused())) return;   // pas pendant Play the story
  // fromTo : d'un état de départ (presque transparent, décalé)
  // vers un état d'arrivée (visible, à sa place)
  // stagger : les lignes partent l'une après l'autre
  gsap.fromTo('#year-panel p', { opacity: 0.2, x: 6 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.04 });
});

/* 2. Niveau 4 : Play the story */
// Change le texte et l'icône du bouton
function setPlayLabel(text) {
  document.getElementById('play-label').textContent = text;
  // icône pause (deux traits) ou lecture (triangle)
  playButton.querySelector('path').setAttribute('d', text === 'Pause' ? 'M4 2 V12 M10 2 V12' : 'M3 2 L12 7 L3 12 Z');
}

// Coupe une courbe à l'année atteinte : avant = gardé, après = vide
function cutSeries(values) {
  const whole = Math.floor(progress.year);   // année entière (ex. 7.4 donne 7)
  return values.map((value, index) => {
    if (index <= whole) return value;        // années passées : on garde
    if (index === whole + 1) return values[whole] + (value - values[whole]) * (progress.year - whole);   // morceau entre deux années
    return null;                             // années futures : rien (null n'est pas dessiné)
  });
}

// Appelée à chaque image de l'animation
function drawStoryFrame() {
  setSeries(cutSeries);             // courbes coupées à l'année atteinte
  const whole = Math.floor(progress.year);
  if (whole !== state.selected) {   // nouvelle année : on met à jour le panneau
    state.selected = whole;
    updatePanel();
  }
  chart.update('none');             // redessine tout de suite
}

// Remet les courbes entières et libère l'axe vertical
function endStory() {
  story = null;                            // plus d'animation en cours
  chart.options.scales.y.min = undefined;  // undefined = Chart.js recalcule l'axe
  chart.options.scales.y.max = undefined;
  setSeries();                             // courbes complètes
  chart.update('none');
}

// Lance l'animation
function startStory() {
  progress.year = state.start;                       // on part de la première année affichée
  chart.options.scales.y.min = chart.scales.y.min;   // l'axe ne bouge pas pendant l'animation
  chart.options.scales.y.max = chart.scales.y.max;
  // GSAP fait monter progress.year jusqu'à la dernière année
  story = gsap.to(progress, {
    year: YEARS.length - 1,
    duration: (YEARS.length - 1 - state.start) * 0.6,   // 0,6 seconde par année
    ease: 'none',                                       // vitesse constante
    onUpdate: drawStoryFrame,                           // à chaque image
    onComplete: () => {                                 // à la fin
      endStory();
      selectYear(YEARS.length - 1);
      setPlayLabel('Replay');
    }
  });
  setPlayLabel('Pause');
}

// Clic : lancer, pause ou reprendre
playButton.addEventListener('click', () => {
  if (!story) {
    startStory();               // rien en cours : on lance
  } else if (story.paused()) {
    story.resume();             // en pause : on reprend
    setPlayLabel('Pause');
  } else {
    story.pause();              // en cours : on met en pause
    setPlayLabel('Resume');
  }
});

// On arrête l'animation si on change d'aliment ou de période
function stopStory() {
  if (story) {
    story.kill();               // on supprime l'animation
    endStory();
    updatePanel();
  }
  setPlayLabel('Play the story');
}

// Les boutons d'aliment et le curseur arrêtent l'histoire
document.querySelectorAll('.pill[data-food]').forEach((button) => button.addEventListener('click', stopStory));
document.getElementById('period').addEventListener('input', stopStory);
