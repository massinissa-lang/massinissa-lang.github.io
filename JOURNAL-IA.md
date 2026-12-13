# Journal d'usage de l'IA : Portfolio (projet final)

- Étudiant·e : Massinissa Toumi
- Outils utilisés (noms) : Claude (Anthropic)
- J'ai utilisé une IA : oui

## Entrées

### Entrée 1

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Structurer le dépôt du projet.
- Ce que l'IA a proposé : Une organisation des dossiers et des fichiers qui respecte l'énoncé de l'exercice (index.html, css/, js/, assets/, README.md, JOURNAL-IA.md).
- Ce que j'ai gardé / modifié / rejeté : J'ai gardé toute la structure du dossier.
- Ce que j'ai appris ou vérifié moi-même : Comment structurer un dossier pour travailler sur un site statique sans framework comme React, Vue ou jQuery.

### Entrée 2

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Créer la structure sémantique d'une page HTML avec des ancres, une feuille CSS qui gère le style global avec deux @media, le menu mobile, l'affichage et le filtre des projets, et la validation du formulaire avec preventDefault.
- Ce que l'IA a proposé : Une base de départ fonctionnelle et commentée (index.html, css/styles.css, js/menu.js, js/projets.js, js/contact.js), avec des textes provisoires à compléter à ma convenance.
- Ce que j'ai gardé / modifié / rejeté : J'ai tout gardé, puis j'ai remplacé les projets d'exemple par mes propres projets dans le tableau d'objets ; le JavaScript les affiche et les filtre ensuite.
- Ce que j'ai appris ou vérifié moi-même : Utiliser JavaScript pour afficher des données de manière dynamique sur un site.

### Entrée 3

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Rédiger le README.md demandé dans les spécifications.
- Ce que l'IA a proposé : Un README avec mon nom, l'URL du site GitHub Pages et celle du dépôt, les instructions pour cloner et ouvrir le projet en local, la structure des fichiers, la liste des sections, ce qui est fait et les bonus, puis les crédits des logos.
- Ce que j'ai gardé / modifié / rejeté : J'ai tout gardé, car c'était déjà bien structuré ; j'ai seulement ajouté les liens qui manquaient.
- Ce que j'ai appris ou vérifié moi-même : Comment structurer un fichier README dans un dépôt GitHub pour présenter son projet.

### Entrée 4

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Ajouter le logo de chaque technologie dans la section Compétences (HTML5, CSS3, JavaScript, TypeScript, React, Java, Python, Git et GitHub), puis Kotlin, Android, SQL et UI/UX design.
- Ce que l'IA a proposé : Copier les logos SVG de la bibliothèque Devicon (licence MIT) dans assets/logos/ ; pour SQL et UI/UX, qui n'ont pas de logo officiel, deux icônes génériques dessinées pour le site ; des balises img avec alt="" puisque le nom de la technologie est écrit à côté ; chaque carte en flex colonne avec un effet au survol ; le crédit Devicon ajouté au README.
- Ce que j'ai gardé / modifié / rejeté : J'ai utilisé tous les logos proposés et je les ai adaptés à mon site.
- Ce que j'ai appris ou vérifié moi-même : Qu'on peut créer ses propres icônes (en SVG) quand un logo n'existe pas, pour répondre aux besoins de son site.

### Entrée 5

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Générer un favicon avec mes initiales.
- Ce que l'IA a proposé : Un favicon au format SVG avec les initiales MT.
- Ce que j'ai gardé / modifié / rejeté : Je l'ai gardé et intégré à mon site.
- Ce que j'ai appris ou vérifié moi-même : Comment créer un favicon adapté aux particularités de son site.

### Entrée 6

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Ajouter une photo de profil à côté de mon nom dans l'accueil.
- Ce que l'IA a proposé : Recadrer la photo en carré et la compresser (assets/photo.jpg, 14 Ko) ; regrouper le texte de l'accueil dans une div ; une mise en page flex, avec la photo au-dessus du texte sur mobile grâce à order: -1 et à droite sur grand écran ; une photo ronde avec border-radius: 50 % et object-fit: cover.
- Ce que j'ai gardé / modifié / rejeté : J'ai utilisé ce que l'IA m'a proposé.
- Ce que j'ai appris ou vérifié moi-même : Comment utiliser les div et le CSS pour gérer l'affichage et la disposition des éléments sur un site.

### Entrée 7

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Justifier les textes de la section À propos et des cartes de projets.
- Ce que l'IA a proposé : text-align: justify sur .texte-lisible et .carte p. La coupure automatique des mots (hyphens: auto), d'abord ajoutée, a été retirée après test, car elle coupait des noms propres (« TypeS-cript », « Gi-tHub »).
- Ce que j'ai gardé / modifié / rejeté : J'ai gardé la modification proposée.
- Ce que j'ai appris ou vérifié moi-même : Comment gérer la justification du texte avec le CSS.

### Entrée 8

- Date : 2026-12-12
- Outil : Claude
- Besoin / prompt (résumé) : Après avoir remplacé les projets par les miens dans js/projets.js, les filtres ne s'affichaient plus correctement.
- Ce que l'IA a proposé : Cause trouvée : j'avais écrit la propriété « catégorie » (avec accent) alors que le code lit projet.categorie (sans accent) ; la valeur était donc undefined, sans aucune erreur dans la console. Correction : une propriété categories sous forme de tableau, pour qu'un projet puisse avoir plusieurs catégories ; join(", ") pour l'étiquette de la carte, includes() pour le filtre, flatMap() et new Set() pour créer les boutons sans doublon.
- Ce que j'ai gardé / modifié / rejeté : J'ai gardé la correction, qui modifie la façon dont les projets sont filtrés.
- Ce que j'ai appris ou vérifié moi-même : Utiliser JavaScript pour filtrer des données.

## Bilan

- Parts approximatives : idée 15 % / code 25 % / texte 10 % / débogage 50 %
- Sans l'IA, qu'est-ce qui m'aurait pris plus de temps ? La gestion de la responsivité de mon site, la génération de contenu HTML avec JavaScript et l'utilisation de variables dans le CSS.
- Qu'est-ce que je sais maintenant expliquer sans l'outil ?
    - la structure d'un site statique sans framework (index.html, dossiers css/, js/ et assets/) ;
    - l'affichage dynamique de données avec JavaScript, à partir d'un tableau d'objets ;
    - le filtrage de ces données avec JavaScript ;
    - la gestion de la disposition des éléments avec des div et le CSS, et la justification du texte ;
    - la création d'icônes SVG et d'un favicon adaptés aux besoins de mon site ;
    - la structure d'un README pour présenter un projet dans un dépôt GitHub.
