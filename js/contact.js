// =========================================================
// Formulaire de contact : validation côté client, sans envoi réel.
// preventDefault() empêche le rechargement de la page ; les
// messages d'erreur ou de succès sont écrits dans la page (DOM).
// =========================================================

const formulaire = document.querySelector("#formulaire-contact");
const champNom = document.querySelector("#nom");
const champCourriel = document.querySelector("#courriel");
const champMessage = document.querySelector("#message");
const statutFormulaire = document.querySelector("#statut-formulaire");

// Forme simple d'un courriel : texte@texte.texte, sans espace
const MODELE_COURRIEL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LONGUEUR_MIN_MESSAGE = 10;

// Affiche le message d'erreur sous un champ (ou l'efface si message est vide)
function afficherErreur(champ, message) {
    const zoneErreur = document.querySelector(`#erreur-${champ.id}`);
    zoneErreur.textContent = message;
    champ.setAttribute("aria-invalid", message ? "true" : "false");
}

// Vérifie les trois champs ; renvoie true si tout est valide
function validerFormulaire() {
    let estValide = true;

    // trim() retire les espaces au début et à la fin
    const nom = champNom.value.trim();
    if (nom === "") {
        afficherErreur(champNom, "Veuillez indiquer votre nom.");
        estValide = false;
    } else {
        afficherErreur(champNom, "");
    }

    const courriel = champCourriel.value.trim();
    if (courriel === "") {
        afficherErreur(champCourriel, "Veuillez indiquer votre courriel.");
        estValide = false;
    } else if (!MODELE_COURRIEL.test(courriel)) {
        afficherErreur(
            champCourriel,
            "Ce courriel n'est pas valide (ex. nom@domaine.com).",
        );
        estValide = false;
    } else {
        afficherErreur(champCourriel, "");
    }

    const message = champMessage.value.trim();
    if (message.length < LONGUEUR_MIN_MESSAGE) {
        afficherErreur(
            champMessage,
            `Le message doit contenir au moins ${LONGUEUR_MIN_MESSAGE} caractères.`,
        );
        estValide = false;
    } else {
        afficherErreur(champMessage, "");
    }

    return estValide;
}

formulaire.addEventListener("submit", (evenement) => {
    // Empêche l'envoi classique du formulaire, donc le rechargement de la page
    evenement.preventDefault();

    if (validerFormulaire()) {
        const nom = champNom.value.trim();
        statutFormulaire.textContent = `Merci ${nom} ! Votre message est prêt (démonstration : aucun envoi réel).`;
        statutFormulaire.className = "formulaire__statut succes";
        formulaire.reset();
    } else {
        statutFormulaire.textContent =
            "Le formulaire contient des erreurs : corrigez les champs indiqués.";
        statutFormulaire.className = "formulaire__statut erreur";
        // Place le curseur dans le premier champ à corriger
        formulaire.querySelector('[aria-invalid="true"]').focus();
    }
});
