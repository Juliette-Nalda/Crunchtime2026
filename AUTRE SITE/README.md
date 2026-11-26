# Génie — maquette cliquable

Maquette de **Génie**, l'assistant IA du Quartier du Génie (Jambes, Namur), réalisée pour le challenge *Passeport durable* HELHa × Thomas & Piron.

> Scénario de démonstration : les noms, dates et mesures du drone sont simulés.

## Pages

| Page | Fichier |
|---|---|
| Connexion | `index.html` |
| Ma journée (briefing du lundi, sélecteur de rôle, planning) | `journee.html` |
| Scan drone du week-end | `drone.html` |
| Demander à Génie | `genie.html` |
| Engagements et mémoire du projet | `engagements.html` |
| Identité de Génie (planche de présentation) | `identite.html` |

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Publier avec GitHub Pages

1. Pousser ces fichiers à la racine d'une branche (par ex. `maquette`).
2. Dans le dépôt : **Settings › Pages › Source : Deploy from a branch**, choisir la branche et le dossier `/ (root)`.
3. Le site est disponible à l'adresse `https://<utilisateur>.github.io/<depot>/`.

## Technique

- HTML et CSS simples, aucune dépendance à installer.
- Les parties interactives utilisent `assets/mini-runtime.js`, un petit moteur qui remplit les modèles `<template>` de chaque page.
- Polices : Inter et Space Grotesk (Google Fonts).
- Avatar de Génie : `assets/genie-avatar.svg`.
