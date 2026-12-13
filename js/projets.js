// =========================================================
// Projets : les données sont dans un tableau d'objets.
// Le JavaScript crée les boutons de filtre et les cartes.
// Pour ajouter un projet, il suffit d'ajouter un objet au tableau.
// =========================================================

const projets = [
    {
        titre: "Liste des étudiants",
        description:
            "Application Android permettant d'ajouter des étudiants au hasard, de les supprimer, de consulter leurs détails et de réinitialiser la liste. La liste est conservée lors d'une rotation de l'écran.",
        categorie: "Java",
        lien: "",
    },
    {
        titre: "Gestion des ventes de téléphones",
        description:
            "Base de données SQL Server de cinq tables reliées (clients, ventes, paiements, téléphones et lignes de vente), avec des données de test et cinq requêtes de recherche et de tri.",
        categorie: "SQL",
        lien: "",
    },
    {
        titre: "Calculateur de notes",
        description:
            "Application console en Java qui valide trois notes, calcule la moyenne et affiche la mention ainsi que le résultat de l'étudiant.",
        categorie: "Java",
        lien: "",
    },
    {
        titre: "Portfolio",
        description:
            "Site web personnel en cours de développement avec HTML, CSS et JavaScript, destiné à présenter son parcours, ses compétences et ses projets.",
        categorie: "HTML/CSS, JavaScript",
        lien: "",
    },
];

const conteneurProjets = document.querySelector("#liste-projets");
const conteneurFiltres = document.querySelector("#filtres");

// Crée et renvoie la carte (élément <article>) d'un projet
function creerCarteProjet(projet) {
    const carte = document.createElement("article");
    carte.className = "carte";

    // textContent (et non innerHTML) : le texte est inséré tel quel, sans être interprété comme du HTML
    const titre = document.createElement("h3");
    titre.textContent = projet.titre;

    const categorie = document.createElement("p");
    categorie.className = "carte__categorie";
    categorie.textContent = projet.categorie;

    const description = document.createElement("p");
    description.textContent = projet.description;

    carte.append(titre, categorie, description);

    // Si le projet a un lien, on crée un vrai lien ; sinon, une mention « bientôt »
    if (projet.lien) {
        const lien = document.createElement("a");
        lien.className = "carte__lien";
        lien.href = projet.lien;
        lien.target = "_blank";
        lien.rel = "noopener";
        lien.textContent = "Voir le projet";
        carte.append(lien);
    } else {
        const bientot = document.createElement("p");
        bientot.className = "carte__lien carte__lien--bientot";
        bientot.textContent = "Lien bientôt disponible";
        carte.append(bientot);
    }

    return carte;
}

// Vide le conteneur puis affiche la liste de projets reçue
function afficherProjets(liste) {
    conteneurProjets.innerHTML = "";
    liste.forEach((projet) => {
        conteneurProjets.append(creerCarteProjet(projet));
    });
}

// Affiche tous les projets, ou seulement ceux de la catégorie choisie
function filtrerProjets(categorie) {
    if (categorie === "Tous") {
        afficherProjets(projets);
    } else {
        const projetsFiltres = projets.filter(
            (projet) => projet.categorie === categorie,
        );
        afficherProjets(projetsFiltres);
    }
}

// Marque le bouton cliqué comme actif et les autres comme inactifs
function activerFiltre(boutonChoisi) {
    conteneurFiltres.querySelectorAll(".filtre").forEach((bouton) => {
        bouton.setAttribute("aria-pressed", String(bouton === boutonChoisi));
    });
}

// Crée un bouton par catégorie, à partir des projets eux-mêmes
function creerFiltres() {
    // new Set() retire les doublons ; « ... » transforme le Set en tableau
    const categories = [
        "Tous",
        ...new Set(projets.map((projet) => projet.categorie)),
    ];

    categories.forEach((categorie) => {
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.className = "filtre";
        bouton.textContent = categorie;
        bouton.setAttribute("aria-pressed", String(categorie === "Tous"));

        bouton.addEventListener("click", () => {
            activerFiltre(bouton);
            filtrerProjets(categorie);
        });

        conteneurFiltres.append(bouton);
    });
}

// Au chargement : on crée les filtres et on affiche tous les projets
creerFiltres();
afficherProjets(projets);
