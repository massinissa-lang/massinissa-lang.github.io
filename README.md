# Portfolio — Massinissa Toumi

Portfolio personnel en HTML, CSS et JavaScript natif (sans framework, sans base de données), réalisé pour le projet final du cours de programmation web client.

- **Site en ligne (GitHub Pages) :** https://massinissa-lang.github.io/
- **Dépôt GitHub :** https://github.com/massinissa-lang/massinissa-lang.github.io
## Ouvrir le projet en local

```bash
git clone https://github.com/massinissa-lang/massinissa-lang.github.io.git
cd massinissa-lang.github.io

Ouvrir ensuite `index.html` dans un navigateur (double-clic), ou lancer l'extension **Live Server** de VS Code.

## Structure des fichiers

```
index.html          page unique, navigation par ancres
css/styles.css      feuille de style externe (mobile d'abord)
js/theme.js         mode clair / sombre (chargé dans le <head>)
js/menu.js          menu compact sur petit écran
js/projets.js       tableau d'objets des projets, affichage et filtre
js/contact.js       validation du formulaire de contact
assets/favicon.svg  icône de l'onglet
assets/photo.jpg    photo de profil (accueil)
assets/logos/       logos des technologies (Devicon)
JOURNAL-IA.md       journal d'usage de l'IA
README.md           ce fichier
```

## Sections

Une seule page, avec un menu commun vers chaque section :

1. En-tête et navigation (bouton « Menu » sur petit écran)
2. Accueil — `#accueil`
3. À propos — `#a-propos`
4. Compétences — `#competences`
5. Projets — `#projets`
6. Contact — `#contact`
7. Pied de page

## Ce qui est fait

- HTML sémantique (`header`, `nav`, `main`, `section`, `footer`) ; chaque champ du formulaire a un `label` lié.
- CSS externe, approche mobile d'abord, deux `@media` (768 px et 1024 px), états `:hover` et `:focus-visible`.
- Menu mobile en JavaScript (`aria-expanded`), refermé au clic sur un lien.
- Projets générés à partir d'un tableau d'objets, avec `createElement` et `textContent`.
- Formulaire de contact validé en JavaScript : `preventDefault`, erreur sous chaque champ, message de succès dans la page, aucun rechargement, aucun envoi réel.

## Bonus

- Filtre des projets par catégorie (boutons générés à partir des données, `aria-pressed`).
- Mode clair / sombre : bouton dans l'en-tête, suit le réglage du système par défaut, choix mémorisé dans `localStorage`. Seules les variables CSS changent.
- Accessibilité : lien d'évitement, focus visible, `aria-live` sur le message du formulaire, `aria-invalid` sur les champs en erreur, respect de `prefers-reduced-motion`.

## Crédits

Logos des technologies : [Devicon](https://devicon.dev) (licence MIT). Chaque logo reste la marque de son propriétaire.
Les icônes SQL et UI/UX design sont des icônes génériques dessinées pour ce portfolio, car ces deux compétences n'ont pas de logo officiel.

## Utilisation de l'IA

Voir [JOURNAL-IA.md](JOURNAL-IA.md).
