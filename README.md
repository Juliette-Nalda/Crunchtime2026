# Génie — l'assistant du Quartier du Génie (version commune)

Maquette web haute fidélité (desktop + aperçu mobile) de **Génie**, l'assistant intelligent du futur Quartier du Génie à Jambes (Namur).
Prototype conceptuel réalisé pour le challenge « Un passeport durable ? » (HELHa × Thomas & Piron).

> ⚠️ **Prototype conceptuel : toutes les données sont fictives.** Aucun logo officiel n'est utilisé.

Cette version réunit les deux maquettes de l'équipe :

- **Juliette** : vue aérienne du scan drone avec comparateur, tâches priorisées, chat sourcé, passeport durable, notifications push, 10 profils (internes et partenaires), aperçu mobile ;
- **Nathan** : identité rouge et noir, scan du week-end et briefing du lundi (« Ma journée »), constats du drone par zone, engagements et mémoire du projet (16 jalons, journal des décisions), planche d'identité de Génie.

La version d'origine de Nathan est conservée telle quelle dans le dossier `AUTRE SITE/`.

## Veille des prix des matériaux

La page **Prix des matériaux** suit chaque mois le prix des matériaux qui conditionnent un engagement : briques de réemploi, châssis bois-alu, arbres, citernes, isolant biosourcé, béton bas carbone, PAC, photovoltaïque. Pour chacun, elle compare l’option durable à l’alternative moins chère et non conforme. Elle chiffre l’impact sur le budget et signale le risque de rompre l’engagement. Génie propose ensuite une parade : prix ferme, achat groupé, ou provision « engagements durables » financée par les baisses de prix.

## Plan d’architecte et stocks des matériaux

- **Scan drone & avancement** comporte deux sous-onglets : le scan drone, et un **plan d’architecte**. Ce plan masse est cliquable (bâtiments conservés ou neufs, espaces publics, arbres, cotes, échelle, cartouche). On peut y superposer l’avancement du scan. Chaque bâtiment a une fiche (niveaux, surface, programme, façades, toiture) et la liste de ses plans.
- **Le planning par bâtiment et par lot** est présenté en **diagramme de Gantt** dans la vue Scan. Chaque bâtiment se déplie en 6 lots, avec la période prévue, la part réalisée et la ligne « aujourd’hui ». Les lots en retard de plus de 5 points apparaissent en rouge. Au survol, on voit les dates, le réalisé et l’attendu.
- **Prix & stocks des matériaux** comporte deux sous-onglets : la veille des prix, et les **stocks**. Pour chaque matériau, on y trouve le stock, le besoin restant, la couverture, le lieu, la prochaine livraison et un statut. La vue présente aussi les aires de stockage et les points d’attention de Génie, par exemple l’aire 3, trop près de l’arbre n°47.

## Scénario de démonstration

Nous sommes le **lundi 13 septembre 2027**. Le drone a scanné le chantier le samedi 11/09, et Génie a analysé le scan le dimanche :

- l'avancement global est de 34 % (+2 pts) ;
- il y a **3 écarts** : des palettes près de l'arbre n°47, un lavage de toupie hors de l'aire étanche, et des briques de réemploi en quantité insuffisante pour les lofts ;
- comme il va pleuvoir mercredi, le coulage de la dalle Villana est avancé à mardi 7 h.

## Ouvrir la maquette

Ouvrez `index.html` dans un navigateur récent. Aucune installation n'est nécessaire.

| URL | Effet |
|---|---|
| `index.html` | écran de connexion et choix du profil |
| `index.html?role=chef#/journee` | entre directement avec un profil |
| `index.html?role=chef&embed=1#/journee` | vue « téléphone » (utilisée par l'aperçu mobile) |

Clés de profil : `chef`, `conducteur`, `gestionnaire`, `be`, `acheteur`, `sqeo`, `marketing`, `direction`, `soustraitant`, `architecte`. Les profils clients ont été retirés. Le passeport durable et l’exemple de notification push acquéreur restent visibles, car ils montrent ce que le client reçoit.

Onglets : `#/journee`, `#/notifications`, `#/avancement`, `#/taches`, `#/passeport`, `#/prix` (profils internes et partenaires uniquement).

- **Passeport & engagements** regroupe deux sous-vues : le passeport par logement, et les engagements et la mémoire du projet (16 jalons, journal des décisions). L’ancienne adresse `#/memoire` ouvre directement la seconde.
- **L’identité de Génie** (pourquoi un bélier, expressions, couleurs, personnalité) s’ouvre depuis le chat : bouton « Qui est Génie ? » ou clic sur l’avatar. L’ancienne adresse `#/identite` y mène aussi.
- **Le chat avec Génie n’est plus un onglet.** On l’ouvre avec la bulle Génie, en bas à droite, présente partout sauf sur l’écran de connexion. Tous les boutons « Demander à Génie » l’ouvrent aussi. Le bouton « Ouvrir en grand » mène à la page plein écran `#/chat`. En mobile, le chat s’ouvre en plein écran.
- **À la première ouverture du chat dans la session**, une fenêtre rappelle que Génie ne répond qu’à partir de la base du projet. Il cite ses sources, n’invente rien et ne donne ni avis financier ni avis juridique.

## Structure

```
index.html            page unique (coquille + vues)
assets/css/style.css  identité visuelle (rouge #E43017 / noir #1A1A1A) et responsive
assets/js/data.js     base de données fictive commune
assets/js/data-prix.js veille des prix des matériaux (données fictives)
assets/js/data-plan.js plan d’architecte et stocks des matériaux (données fictives)
assets/js/mascot.js   mascotte vectorielle (4 expressions, fond rond rouge en option)
assets/js/icons.js    pictogrammes des 6 engagements + icônes UI
assets/js/photos.js   « photos drone » illustratives (SVG)
assets/js/scan.js     vue aérienne en nuage de points + comparateur
assets/js/app.js      navigation et logique des écrans
AUTRE SITE/           version d'origine de Nathan (référence)
```
