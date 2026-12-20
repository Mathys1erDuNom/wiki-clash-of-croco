# Wiki Clash of Croco

Site statique qui explique le jeu : principe, ressources, bâtiments, troupes et progression par niveau de Hutte du Chef.

## Ouvrir

Ouvre `index.html` dans un navigateur. Aucune installation nécessaire.

## Mettre à jour après un changement du jeu

Les valeurs (coûts, PV, dégâts, déblocages, limites par niveau) sont lues depuis `../CLASH_OF_CROCO/src/data.ts` :

```bash
node build-data.mjs
```

Ça régénère `data.js`. Ne modifie jamais `data.js` à la main.

Le texte de l'accueil est dans `index.html`. Les règles de déblocage par niveau de Hutte (nombre max, niveau max, troupes disponibles) sont recalculées dans `app.js` à partir des mêmes règles que `src/economy.ts`. Si ces règles changent dans le jeu, mets `app.js` à jour aussi.

## Fichiers

- `index.html` : structure et accueil
- `style.css` : apparence
- `app.js` : affichage des bâtiments, des troupes et des tableaux de progression
- `build-data.mjs` : génère `data.js` depuis le code du jeu
- `data.js` : données générées (ne pas éditer)
