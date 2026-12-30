# Boutique React

Mini-boutique e-commerce réalisée avec React et TypeScript (Vite) dans le cadre de l'Atelier 2 : catalogue, recherche, filtre par catégorie et gestion du panier.

## Installation et lancement

npm install
npm run dev

## Comparaison Atelier 1 vs Atelier 2

- Combien de fois écriviez-vous afficherPanier() ou afficherCatalogue() dans l'Atelier 1 ? Et dans l'Atelier 2 ?
  Dans l'Atelier 1, il fallait appeler explicitement ces fonctions de rendu à chaque événement. Dans l'Atelier 2, on ne les appelle plus : React recalcule et met à jour l'affichage automatiquement à partir de l'état (useState) et des valeurs dérivées.
- Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?
  Les fichiers de domaine et de logique pure (types.ts, catalogue.ts, outils.ts et panier.ts) restent réutilisables sans dépendre du DOM, car ils ne gèrent pas l'affichage.
- Un avantage de React ressenti, et une difficulté :
  - Avantage : la synchronisation automatique de l'interface et la modularité par composants (Entete, BarreFiltres, Catalogue, CarteProduit, Panier).
  - Difficulté : la circulation des props entre composants et la rigueur des types TypeScript.
