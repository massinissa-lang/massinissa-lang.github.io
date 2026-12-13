// =========================================================
// Menu mobile : ouvre et ferme la liste de liens sur petit écran.
// Sur grand écran, le bouton est caché par le CSS (@media).
// =========================================================

const boutonMenu = document.querySelector(".menu-bouton");
const menuPrincipal = document.querySelector("#menu-principal");

// Ouvre le menu s'il est fermé, le ferme s'il est ouvert
function basculerMenu() {
    // toggle() ajoute ou retire la classe et renvoie true si elle est maintenant présente
    const estOuvert = menuPrincipal.classList.toggle("est-ouvert");
    // aria-expanded indique aux lecteurs d'écran si le menu est ouvert
    boutonMenu.setAttribute("aria-expanded", String(estOuvert));
}

function fermerMenu() {
    menuPrincipal.classList.remove("est-ouvert");
    boutonMenu.setAttribute("aria-expanded", "false");
}

boutonMenu.addEventListener("click", basculerMenu);

// Quand on choisit une section, on referme le menu
menuPrincipal.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", fermerMenu);
});
