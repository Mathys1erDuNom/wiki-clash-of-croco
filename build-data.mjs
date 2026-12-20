// Génère data.js à partir des données du jeu (CLASH_OF_CROCO/src/data.ts).
// Lancer : node build-data.mjs   (Node 22.18+ lit le TypeScript directement)
import { writeFileSync } from 'node:fs';
import { BUILDINGS, TROOPS, RESOURCES, TRAIN_SPEEDUP_PER_LEVEL } from '../CLASH_OF_CROCO/src/data.ts';
import { SPRITES } from '../CLASH_OF_CROCO/src/sprites.ts';

const out = `// Fichier généré par build-data.mjs à partir de CLASH_OF_CROCO/src/data.ts et src/sprites.ts. Ne pas éditer à la main.
window.GAME = ${JSON.stringify({ BUILDINGS, TROOPS, RESOURCES, TRAIN_SPEEDUP_PER_LEVEL, SPRITES }, null, 1)};
`;

writeFileSync(new URL('./data.js', import.meta.url), out);
console.log(`data.js écrit : ${Object.keys(BUILDINGS).length} bâtiments, ${Object.keys(TROOPS).length} troupes.`);
