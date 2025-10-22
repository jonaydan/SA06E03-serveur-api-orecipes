# Serveur pour gérer des recettes

Il faut commencer par installer le nécessaire en utilisant le gestionnaire de paquets NPM :

```bash
cd SA06E03-serveur-api-orecipes
npm i
```

On ne fait l'installation qu'une fois.

Quand c'est fait, tu peux lancer le serveur en une commande (il faut être dans le répertoire `SA06E03-serveur-api-orecipes`) :

```bash
npm start
```

Ça nous donne quoi tout ça ?

- l'API REST des recettes est disponible sur ta machine :
  - http://localhost:3000/recipes : liste des recettes
  - http://localhost:3000/recipes/{id} : accès à une recette

Par exemple l'URL (ou adresse Web, ou *endpoint*) http://localhost:3000/recipes/1 donne le résultat :

```json
{
  "id": "1",
  "title": "Spaghetti Carbonara",
  "image": "http://localhost:3000/spaghetti-carbonara.webp",
  "description": "- Cuire les spaghettis al dente.\n- Faire revenir les lardons et ajouter la crème.\n- Mélanger le tout avec du parmesan et servir."
}
```

> 📝 Notes :
> - le serveur d'API REST utilise [json-server](https://github.com/typicode/json-server), c'est pratique en développement, pour aller vite, mais ce n'est pas sécurisé et c'est très limité
> - toutes les images ont été réduites selon la taille d'affichage et sont au format [WebP](https://fr.wikipedia.org/wiki/WebP). Ça permet d'optimiser les ressources.
> - si tu ne fournis pas d'id dans une requête POST (création), il sera généré automatiquement

Pour arrêter le serveur : `Ctrl + C` dans le terminal.

Pour le relancer : `npm start`.

## Réinitialiser la base de données
Si tu as fait des modifications dans la base de données (ajout, modification, suppression de recettes) et que tu veux revenir à l'état initial, tu peux réinitialiser la base de données avec la commande :

```bash
npm run db:reset
```

## Résumé des commandes

| Commande           | Description                                                  |
| ------------------ | ------------------------------------------------------------ |
| `npm i`            | Installer les dépendances du projet (à faire une seule fois) |
| `npm start`        | Démarrer l'API                                               |
| `npm run db:reset` | Réinitialiser la base de données à son état initial          |
| `Ctrl` + `C`       | Arrêter le serveur dans le terminal                          |
