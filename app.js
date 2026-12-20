// Rendu du wiki à partir de window.GAME (généré par build-data.mjs).
const G = window.GAME;
const B = G.BUILDINGS;
const T = G.TROOPS;
const HUTS = [1, 2, 3, 4, 5];

const RES = { gold: 'or', chicken: 'poulets', emerald: 'émeraudes' };
const TRAINER_NAME = { ground: 'Caserne du marais', air: 'Caserne aérienne', necro: 'Caserne des ombres' };
const TRAINER_KIND = { ground: 'au sol', air: 'volante', necro: 'des ombres' };

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = x => Number(x).toLocaleString('fr-FR');
// Image du jeu (SVG de src/sprites.ts) : b_<bâtiment> ou t_<troupe>.
const icon = key => G.SPRITES[key]
  ? `<img class="icon" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(G.SPRITES[key])}" alt="">`
  : '';
const cost = c => Object.keys(c || {}).length
  ? Object.entries(c).map(([r, v]) => `${num(v)} ${RES[r]}`).join(' · ')
  : 'gratuit';
const dur = s => {
  if (!s) return '—';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return [h && `${h} h`, m && `${m} min`, x && `${x} s`].filter(Boolean).join(' ');
};

// ---- Règles par niveau de Hutte du Chef (même logique que economy.ts) ----
const hutReq = d => d.hutRequired ?? 1;
const countAt = (d, h) => h < hutReq(d) ? 0 : (d.maxByHut ? d.maxByHut[h - 1] : d.max);
const maxLvlAt = (d, h) => h < hutReq(d) ? 0 : Math.min(d.levels.length, d.maxLevelByHut ? d.maxLevelByHut[h - 1] : h);
const available = (d, h) => countAt(d, h) > 0 && maxLvlAt(d, h) > 0;

const trainerOf = k => T[k].barracks ?? (T[k].flying ? 'air' : 'ground');
const troopMax = k => T[k].maxLevel ?? T[k].levels.length;
const labNeeded = (k, lvl) => T[k].labRequired[lvl] ?? lvl;
const trainerLevelAt = (t, h) => Math.max(0, ...Object.values(B)
  .filter(d => d.trains === t).map(d => countAt(d, h) > 0 ? maxLvlAt(d, h) : 0));
const labLevelAt = h => maxLvlAt(B.lab, h);
const trainableAt = (k, h) => trainerLevelAt(trainerOf(k), h) >= (T[k].barracksRequired ?? 1);
const troopMaxAt = (k, h) => {
  let lvl = 1;
  while (lvl < troopMax(k) && labNeeded(k, lvl + 1) <= labLevelAt(h)) lvl++;
  return lvl;
};
const playerTroops = Object.keys(T).filter(k => !T[k].summonOnly);

// ---- Bâtiments ----
const GROUPS = [
  ['Base', ['hq', 'lab', 'workshop']],
  ['Ressources', ['goldMine', 'chickenFarm', 'emeraldMine', 'goldStore', 'chickenStore', 'emeraldStore']],
  ['Armée', ['barracks', 'aerialBarracks', 'necroBarracks', 'camp']],
  ['Défenses', ['cannon', 'mortar', 'sarbacaneTower', 'airDefense', 'bombTower']],
];

function buildingRole(d) {
  if (d.res) return `Produit des ${RES[d.res]} en continu, à récupérer dans le village.`;
  if (d.store) return `Augmente la quantité maximale de ${RES[d.store]} que tu peux stocker.`;
  if (d.trains) return `Forme les troupes ${TRAINER_KIND[d.trains]}. Chaque niveau au-dessus de 1 les forme plus vite.`;
  if (d.lab) return 'Débloque les niveaux supérieurs des troupes. Son niveau fixe le niveau maximum atteignable.';
  if (d.workshop) return 'Ajoute un ouvrier : chaque atelier terminé accélère les constructions.';
  if (d.defense) {
    const targets = d.airOnly ? 'seulement les troupes volantes'
      : d.hitsAir ? 'les troupes au sol et volantes' : 'seulement les troupes au sol';
    return `Défense : attaque ${targets}.${d.splash ? ' Ses tirs touchent aussi les troupes proches de la cible.' : ''}`;
  }
  if (d.levels[0].housing) return "Fournit des places pour l'armée : plus de camps = armée plus grande.";
  return 'Bâtiment principal : son niveau détermine ce que tu peux construire.';
}

function buildingEffect(l) {
  const parts = [];
  if (l.perMin) parts.push(`+${l.perMin}/min (stock max ${num(l.cap)})`);
  if (l.store) parts.push(`stock max ${num(l.store)}`);
  if (l.housing) parts.push(`${l.housing} places d'armée`);
  if (l.dps) parts.push(`${l.dps} dégâts/s · portée ${l.range} cases`);
  return parts.join(' · ') || '—';
}

function renderBuildings() {
  const html = GROUPS.map(([title, keys]) => `
    <h2>${title}</h2>
    ${keys.map(k => {
      const d = B[k];
      const levels = d.levels.map((l, i) => `
        <tr>
          <td>${i + 1}${i === 0 ? ' <span class="badge">construction</span>' : ''}</td>
          <td>${cost(l.cost)}</td>
          <td>${dur(l.sec)}</td>
          <td>${num(l.hp)}</td>
          <td>${buildingEffect(l)}</td>
        </tr>`).join('');
      return `
      <details>
        <summary>${icon('b_' + k)}${esc(d.name)}<span class="tag">Hutte ${hutReq(d)}+</span></summary>
        <p>${buildingRole(d)}</p>
        <p class="facts">
          <span>Taille : ${d.size}×${d.size}</span>
          <span>Quantité max : ${d.max}</span>
          <span>Niveaux : ${d.levels.length}</span>
        </p>
        <div class="table-wrap"><table>
          <thead><tr><th>Niveau</th><th>Coût</th><th>Temps</th><th>PV</th><th>Effet</th></tr></thead>
          <tbody>${levels}</tbody>
        </table></div>
      </details>`;
    }).join('')}`).join('');
  document.getElementById('buildings').innerHTML = html;
}

// ---- Troupes ----
function troopFacts(k) {
  const d = T[k];
  const out = [];
  if (d.flying) out.push('Volante : seules les défenses qui tirent en l\'air peuvent la toucher.');
  if (d.spins) out.push('Tourne sur elle-même : touche le bâtiment visé et ceux qui sont proches.');
  else if (d.splash) out.push(`Dégâts de zone (rayon ${d.splash} cases autour de la cible).`);
  if (d.prefers === 'defense') out.push('Cible en priorité les défenses.');
  if (d.prefers === 'resource') out.push('Cible en priorité les ressources (mines et élevages), où elle fait plus de dégâts.');
  if (d.resourceBonus) out.push(`Dégâts ×${d.resourceBonus} sur les mines d'or et les élevages de poulets.`);
  if (d.wanders) out.push('N\'a pas de cible : survole la base ennemie et lâche une bombe sur chaque bâtiment.');
  if (d.summons) {
    const s = T[d.summons.kind];
    out.push(`Invoque ${d.summons.count} ${s.name.toLowerCase()}s toutes les ${d.summons.every} s (jusqu'à ${d.summons.max} en même temps).`);
    out.push(`${s.name}s : PV ${s.levels.map(l => num(l.hp)).join(' / ')} · dégâts/s ${s.levels.map(l => num(l.dps)).join(' / ')} (selon le niveau du Nécromancien) · portée ${s.range} · vitesse ${s.speed} · cadence ${s.hitEvery} s. Ils restent tant qu'ils ont des PV, même si le Nécromancien meurt.`);
  }
  if (d.levels.some(l => l.heal)) out.push('Soigne les troupes proches (soin par cœur indiqué dans le tableau).');
  return out;
}

function renderTroops() {
  const html = ['ground', 'air', 'necro'].map(t => {
    const keys = playerTroops.filter(k => trainerOf(k) === t);
    return `<h2>${TRAINER_NAME[t]}</h2>` + keys.map(k => {
      const d = T[k];
      const unlock = d.unlock
        ? `${cost(d.unlock.cost)} · ${dur(d.unlock.sec)}`
        : 'dès le départ';
      const rows = d.levels.slice(0, troopMax(k)).map((l, i) => {
        const lvl = i + 1;
        const train = l.cost ?? d.cost;
        const up = l.up ? `${cost(l.up.cost)} · ${dur(l.up.sec)}` : '—';
        const lab = lvl === 1 ? '—' : `Labo niv. ${labNeeded(k, lvl)}`;
        return `
          <tr>
            <td>${lvl}</td>
            <td>${num(l.hp)}</td>
            <td>${l.dps ? num(l.dps) : '—'}${l.heal ? ` · soigne ${l.heal}/cœur` : ''}</td>
            <td>${cost(train)}</td>
            <td>${up}</td>
            <td>${lab}</td>
          </tr>`;
      }).join('');
      return `
      <details>
        <summary>${icon('t_' + k)}${esc(d.name)}<span class="tag">${TRAINER_NAME[trainerOf(k)]} niv. ${d.barracksRequired ?? 1}+</span></summary>
        <p class="facts">
          <span>Déblocage : ${unlock}</span>
          <span>Formation : ${dur(d.trainSec)}</span>
          <span>Portée : ${d.range}</span>
          <span>Vitesse : ${d.speed}</span>
          <span>Cadence : ${d.hitEvery} s</span>
          <span>Places : ${d.space}</span>
        </p>
        ${troopFacts(k).map(f => `<p>${esc(f)}</p>`).join('')}
        <div class="table-wrap"><table>
          <thead><tr><th>Niveau</th><th>PV</th><th>Dégâts/s</th><th>Coût pour former</th><th>Améliorer vers le suivant</th><th>Labo requis</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
      </details>`;
    }).join('');
  }).join('');
  document.getElementById('troops').innerHTML = html;
}

// ---- Progression ----
function renderProgression() {
  // Nouveautés à chaque niveau de Hutte (première fois que c'est disponible).
  const unlocks = HUTS.map(h => {
    const buildings = Object.entries(B).filter(([k, d]) => available(d, h) && !available(d, h - 1)).map(([, d]) => d.name);
    const troops = playerTroops.filter(k => trainableAt(k, h) && !trainableAt(k, h - 1)).map(k => T[k].name);
    const upgrades = Object.entries(B).filter(([k, d]) => available(d, h) && maxLvlAt(d, h) > maxLvlAt(d, h - 1) && available(d, h - 1))
      .map(([, d]) => `${d.name} niv. ${maxLvlAt(d, h)}`);
    const list = [
      ...buildings.map(n => `Bâtiment : ${n}`),
      ...troops.map(n => `Troupe : ${n}`),
      ...upgrades.map(n => `Niveau max : ${n}`),
    ];
    if (h === 1) list.unshift('Les bases de départ : tout le nécessaire pour démarrer');
    return `
      <div class="unlock">
        <h3>Hutte du Chef ${h}</h3>
        <ul>${list.length ? list.map(x => `<li>${esc(x)}</li>`).join('') : '<li>Rien de nouveau</li>'}</ul>
      </div>`;
  }).join('');
  document.getElementById('unlocks').innerHTML = `<div class="unlock-grid">${unlocks}</div>`;

  const head = `<tr><th>Bâtiment</th>${HUTS.map(h => `<th>Hutte ${h}</th>`).join('')}</tr>`;
  const cell = (ok, text) => ok ? `<td>${text}</td>` : '<td class="empty">—</td>';
  const bRows = Object.entries(B).map(([k, d]) => `<tr><td>${esc(d.name)}</td>${HUTS.map(h =>
    cell(available(d, h), `${countAt(d, h)} × niv. ${maxLvlAt(d, h)}`)).join('')}</tr>`).join('');
  document.getElementById('buildingTable').innerHTML =
    `<div class="table-wrap"><table><thead>${head}</thead><tbody>${bRows}</tbody></table></div>
     <p class="note">« 2 × niv. 3 » = tu peux en avoir 2, et chacun peut monter jusqu'au niveau 3. Les réserves et mines sont limitées par le nombre max de la Hutte.</p>`;

  const tRows = playerTroops.map(k => `<tr><td>${esc(T[k].name)}</td>${HUTS.map(h =>
    cell(trainableAt(k, h), `niv. ${troopMaxAt(k, h)}`)).join('')}</tr>`).join('');
  document.getElementById('troopTable').innerHTML =
    `<div class="table-wrap"><table><thead>${head}</thead><tbody>${tRows}</tbody></table></div>
     <p class="note">« niv. X » = niveau max de la troupe, limité par le laboratoire. Une troupe doit aussi être débloquée (coût indiqué sur sa fiche) avant de pouvoir être formée.</p>`;
}

// ---- Navigation ----
function show() {
  const id = (location.hash || '#accueil').slice(1);
  const page = document.getElementById(id) ? id : 'accueil';
  document.querySelectorAll('.page').forEach(s => { s.hidden = s.id !== page; });
  window.scrollTo(0, 0);
}

renderBuildings();
renderTroops();
renderProgression();
window.addEventListener('hashchange', show);
show();
