import risks from './register.json';
import { rating } from './rating.js';

const byId = id => document.getElementById(id);
const entry = byId('entry');
const likelihood = byId('likelihood');
const impact = byId('impact');
const grid = byId('grid');
const cells = new Map();

for (const risk of risks) {
  entry.add(new Option(risk.name, risk.id));
}

// Rows run from the largest impact at the top to the smallest at the bottom.
for (let y = 5; y >= 1; y--) {
  grid.appendChild(document.createElement('span')).textContent = y;
  for (let x = 1; x <= 5; x++) {
    const cell = document.createElement('b');
    cell.className = rating(x * y).toLowerCase();
    cell.textContent = x * y;
    grid.append(cell);
    cells.set(x + ',' + y, cell);
  }
}
for (const label of ['', 1, 2, 3, 4, 5]) {
  grid.appendChild(document.createElement('span')).textContent = label;
}

function displayScore() {
  const risk = risks[entry.selectedIndex];
  const x = likelihood.valueAsNumber;
  const y = impact.valueAsNumber;
  const hypothetical = x !== risk.likelihood || y !== risk.impact;
  byId('likelihood-value').value = x + ' / 5';
  byId('impact-value').value = y + ' / 5';
  byId('mode').textContent = hypothetical ? 'Hypothetical score' : 'Register score';
  byId('result').textContent = x + ' × ' + y + ' = ' + x * y + ' · ' + rating(x * y);
  grid.querySelector('.selected')?.classList.remove('selected');
  cells.get(x + ',' + y).classList.add('selected');
}

function loadScenario() {
  const risk = risks[entry.selectedIndex];
  byId('owner').textContent = risk.owner;
  byId('controls').textContent = risk.nist_control;
  byId('response').textContent = risk.mitigation;
  byId('baseline').textContent = 'Original score ' + risk.score + ' · ' + rating(risk.score);
  likelihood.value = risk.likelihood;
  impact.value = risk.impact;
  displayScore();
}

entry.addEventListener('change', loadScenario);
byId('reset').addEventListener('click', loadScenario);
likelihood.addEventListener('input', displayScore);
impact.addEventListener('input', displayScore);
entry.value = 'R-002';
loadScenario();
byId('explorer').hidden = false;