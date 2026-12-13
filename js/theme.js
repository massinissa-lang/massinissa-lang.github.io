// =========================================================
// Mode clair / sombre.
// Ce script est chargé SANS defer dans le <head> : il applique le thème
// AVANT l'affichage de la page, ce qui évite un « flash » de l'autre thème.
// Le CSS change toutes les couleurs selon l'attribut data-theme de <html>.
// Le choix du visiteur est mémorisé dans localStorage.
// =========================================================

const CLE_THEME = "theme";
const racine = document.documentElement; // l'élément <html>

// Renvoie le thème de départ : le choix mémorisé, sinon le réglage du système
function themeDeDepart() {
    const themeMemorise = localStorage.getItem(CLE_THEME);
    if (themeMemorise) {
        return themeMemorise;
    }
    // matchMedia lit le réglage clair/sombre du système d'exploitation
    const systemeSombre = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches;
    return systemeSombre ? "sombre" : "clair";
}

// Applique un thème : "clair" ou "sombre"
function appliquerTheme(theme) {
    racine.dataset.theme = theme; // écrit data-theme="..." sur <html>
}

appliquerTheme(themeDeDepart());

// Le bouton n'existe qu'une fois le HTML chargé : on attend DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
    const boutonTheme = document.querySelector(".theme-bouton");

    // Icône et état du bouton selon le thème actif
    function mettreAJourBouton() {
        const estSombre = racine.dataset.theme === "sombre";
        boutonTheme.setAttribute("aria-pressed", String(estSombre));
        boutonTheme.textContent = estSombre ? "☀︎" : "☾";
    }

    boutonTheme.addEventListener("click", () => {
        const nouveauTheme =
            racine.dataset.theme === "sombre" ? "clair" : "sombre";
        appliquerTheme(nouveauTheme);
        localStorage.setItem(CLE_THEME, nouveauTheme);
        mettreAJourBouton();
    });

    mettreAJourBouton();
});
