const cards = [...document.querySelectorAll('.mission')];
const panels = [...document.querySelectorAll('.challenge')];
const storageKey = 'merdi-progress';
let progress = {};

try {
  progress = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // The missions still work if browser storage is unavailable.
}

function renderProgress() {
  const count = cards.filter(card => progress[card.dataset.mission] === true).length;
  document.querySelector('#progress-label').textContent = count > 1
    ? `${count} missions sur ${cards.length} explorées`
    : `${count} mission sur ${cards.length} explorée`;

  for (const card of cards) {
    const done = progress[card.dataset.mission] === true;
    card.classList.toggle('is-done', done);
    card.querySelector('.mission-open').textContent = done ? 'Rejouer la mission' : 'Jouer la mission';
  }
}

const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
function setMenu(open) {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
}
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

const stock = document.querySelector('#stock-count');
const type = document.querySelector('#sion-type');
const team = document.querySelector('#sion-team');
const docs = [...document.querySelectorAll('.doc-list button')];

function filterDocs() {
  for (const doc of docs) {
    doc.hidden = (type.value !== 'all' && doc.dataset.type !== type.value)
      || (team.value !== 'all' && doc.dataset.team !== team.value);
  }
  document.querySelector('#doc-empty').hidden = docs.some(doc => !doc.hidden);
}

for (const card of cards) {
  const trigger = card.querySelector('.mission-open');
  const panel = document.getElementById(trigger.dataset.target);

  trigger.setAttribute('aria-controls', panel.id);
  trigger.addEventListener('click', () => {
    panels.forEach(candidate => { candidate.hidden = candidate !== panel; });
    panel.classList.remove('success');
    panel.querySelector('.feedback').textContent = '';
    if (panel.id === 'bake-panel') stock.textContent = '30';
    if (panel.id === 'sion-panel') {
      type.value = 'all';
      team.value = 'all';
      filterDocs();
    }
    const heading = panel.querySelector('h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  });
  panel.querySelector('.close-challenge').addEventListener('click', () => {
    panel.hidden = true;
    trigger.focus();
  });
}

function showResult(control, success, message, key) {
  const panel = control.closest('.challenge');
  panel.querySelector('.feedback').textContent = message;
  if (!success) return;

  panel.classList.add('success');
  progress[key] = true;
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep the progress for this visit.
  }
  renderProgress();
}

document.querySelectorAll('[data-choice-group="bake"] button').forEach(button => {
  button.addEventListener('click', () => {
    if (stock.textContent === '20') return;
    const delivered = button.dataset.choice === 'Pains livrés';
    if (delivered) stock.textContent = '20';
    showResult(button, delivered, delivered
      ? 'Exact. Les 10 pains quittent le stock au moment de la livraison. Il en reste 20.'
      : 'Pas encore : les 10 pains sont encore sur l’étagère.', 'bake');
  });
});

document.querySelectorAll('[data-choice-group="church"] button').forEach(button => {
  button.addEventListener('click', () => {
    const allowed = button.dataset.choice === 'Responsable pastoral';
    showResult(button, allowed, allowed
      ? 'Bonne règle : seul le rôle métier concerné reçoit l’accès nécessaire.'
      : 'Cherchez le rôle qui a besoin de ce dossier pour faire son travail.', 'church');
  });
});

type.addEventListener('change', filterDocs);
team.addEventListener('change', filterDocs);
for (const doc of docs) {
  doc.addEventListener('click', () => {
    const found = doc.dataset.correct === 'true';
    showResult(doc, found, found
      ? 'Trouvé. Le classement et les métadonnées permettent de retrouver la bonne version dans SION.'
      : 'L’indice demandait le contrat de l’équipe finance, signé et en version finale.', 'sion');
  });
}

renderProgress();
document.querySelector('#year').textContent = new Date().getFullYear();
