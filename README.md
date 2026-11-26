# GÉNIE — l'assistant du quartier du Génie

Maquette web haute fidélité (desktop + aperçu mobile) de **Génie**, l'assistant intelligent du futur quartier du Génie à Jambes (Namur).
Prototype conceptuel réalisé pour le challenge « Un passeport durable ? » (HELHa × Thomas & Piron).

> ⚠️ **Prototype conceptuel : toutes les données sont fictives.** Aucun logo officiel n'est utilisé.

## Ouvrir la maquette

Aucune installation : ouvrez simplement `index.html` dans un navigateur récent (Chrome, Edge, Firefox, Safari).
Les polices (Fraunces, DM Sans) sont chargées depuis Google Fonts. Hors ligne, des polices système prennent le relais.

Raccourcis utiles (paramètres d'URL) :

| URL | Effet |
|---|---|
| `index.html` | écran de connexion et choix du profil |
| `index.html?role=chef#/avancement` | entre directement avec un profil (voir les clés ci-dessous) |
| `index.html?role=acquereur&embed=1#/chat` | vue « téléphone » utilisée par l'aperçu mobile |

Clés de profil : `chef`, `conducteur`, `be`, `acheteur`, `sqeo`, `marketing`, `direction`, `soustraitant`, `architecte`, `acquereur`, `coliving`, `investisseur_part`, `investisseur_inst`, `tertiaire`, `syndic`.

## Écrans

1. **Connexion & choix du profil** : Génie accueille l'utilisateur et propose 15 rôles (interne, externes, clients).
2. **Notification du jour** : la chaîne qui va du scan drone de 7h00 à la notification, deux notifications push (chef de chantier, acquéreur), le pop-in d'ouverture et les 15 variantes du message.
3. **Avancement** : le nuage de points du scan drone avec un comparateur hier/aujourd'hui, l'avancement par bâtiment et par lot, la chaîne Études → SAV, la météo et l'heure du dernier scan.
4. **Tâches du jour** : une liste priorisée avec photo drone, responsable, échéance, pictogramme d'engagement et les boutons Valider / Signaler.
5. **Chat avec Génie** : une conversation sourcée, des suggestions selon le profil, l'envoi de photo et la dictée vocale (simulée).
6. **Passeport durable** : une fiche par logement ou par bâtiment, avec les 6 engagements suivis de la promesse à la preuve (Promis / En cours / Prouvé) et leurs documents justificatifs.

Le bouton **Aperçu mobile**, en haut à droite, affiche l'application dans un cadre de téléphone.

## Structure

```
index.html            page unique (coquille + vues)
assets/css/style.css  identité visuelle et responsive
assets/js/data.js     base de données fictive du projet
assets/js/mascot.js   mascotte vectorielle (4 expressions)
assets/js/icons.js    pictogrammes des 6 engagements + icônes UI
assets/js/photos.js   « photos drone » illustratives (SVG)
assets/js/scan.js     vue aérienne en nuage de points + comparateur
assets/js/app.js      navigation et logique des écrans
```
