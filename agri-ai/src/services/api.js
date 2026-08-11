// =====================================
// COUCHE D'ACCÈS AUX DONNÉES
// =====================================
//
// Toutes les pages passent par ce fichier pour lire ou écrire des données.
// Aucune page ne connaît l'URL du back-end ni le format des requêtes.
//
// POUR BRANCHER LE BACK-END :
//   1. Renseigner URL_API ci-dessous (ou la variable VITE_URL_API)
//   2. Passer MODE_MOCK à false
//   3. Créer côté PHP les fichiers indiqués en commentaire au-dessus
//      de chaque fonction
//
// Rien d'autre à modifier dans les pages.
//
// CONVENTION CHOISIE (back-end en PHP sans framework) :
//   - un fichier PHP par ressource : parcelles.php, cultures.php, ...
//   - le fichier regarde $_SERVER["REQUEST_METHOD"] pour savoir quoi faire
//         GET    -> lister
//         POST   -> créer          (corps JSON lu avec php://input)
//         PATCH  -> modifier       (identifiant dans $_GET["id"])
//         DELETE -> supprimer      (identifiant dans $_GET["id"])
//
// A NE PAS OUBLIER CÔTÉ PHP : le front tourne sur http://localhost:5173
// et le back sur un autre port, donc chaque fichier PHP doit renvoyer
// les en-têtes CORS, sinon le navigateur bloquera les appels :
//
//     header("Access-Control-Allow-Origin: http://localhost:5173");
//     header("Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS");
//     header("Access-Control-Allow-Headers: Content-Type");
//     header("Content-Type: application/json; charset=utf-8");
//
//     // le navigateur envoie d'abord une requête OPTIONS : y répondre et sortir
//     if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") { http_response_code(204); exit; }
// =====================================


const URL_API = import.meta.env.VITE_URL_API || "http://localhost/agri-ai-api";

const MODE_MOCK = true;

const DELAI_SIMULE = 300;


import {
    parcellesFictives,
    culturesFictives,
    plantationsFictives,
    alertesFictives,
    profilFictif,
    notificationsFictives,
    preferencesFictives,
} from "./donneesFictives";


// =====================================
// OUTILS INTERNES
// =====================================

// Copie de travail des données fictives : les ajouts et suppressions
// sont conservés tant que l'application n'est pas rechargée.

let parcelles = [...parcellesFictives];
let cultures = [...culturesFictives];
let plantations = [...plantationsFictives];
let alertes = [...alertesFictives];
let profil = { ...profilFictif };
let notifications = { ...notificationsFictives };
let preferences = { ...preferencesFictives };


function simuler(donnees) {

    return new Promise((resoudre) => {
        setTimeout(() => resoudre(structuredClone(donnees)), DELAI_SIMULE);
    });

}


// Appel HTTP réel, utilisé dès que MODE_MOCK vaut false.

async function requete(chemin, options = {}) {

    const reponse = await fetch(`${URL_API}${chemin}`, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
        ...options,
    });

    if (!reponse.ok) {

        throw new Error(
            `Erreur ${reponse.status} sur ${chemin} : ${reponse.statusText}`
        );

    }

    if (reponse.status === 204) {
        return null;
    }

    return reponse.json();

}


// =====================================
// PARCELLES
// =====================================

// GET parcelles.php
export async function listerParcelles() {

    if (MODE_MOCK) {
        return simuler(parcelles);
    }

    return requete("/parcelles.php");

}


// POST parcelles.php
export async function creerParcelle(donnees) {

    if (MODE_MOCK) {

        const parcelle = {
            id_parcelle: Date.now(),
            cultures_en_cours: [],
            ...donnees,
        };

        parcelles = [parcelle, ...parcelles];

        return simuler(parcelle);

    }

    return requete("/parcelles.php", {
        method: "POST",
        body: JSON.stringify(donnees),
    });

}


// DELETE parcelles.php?id=...
export async function supprimerParcelle(id) {

    if (MODE_MOCK) {

        parcelles = parcelles.filter((parcelle) => parcelle.id_parcelle !== id);

        return simuler(null);

    }

    return requete(`/parcelles.php?id=${id}`, { method: "DELETE" });

}


// =====================================
// CULTURES
// =====================================

// GET cultures.php
export async function listerCultures() {

    if (MODE_MOCK) {
        return simuler(cultures);
    }

    return requete("/cultures.php");

}


// POST cultures.php
export async function creerCulture(donnees) {

    if (MODE_MOCK) {

        const culture = {
            id_culture: Date.now(),
            plantations_en_cours: 0,
            ...donnees,
        };

        cultures = [culture, ...cultures];

        return simuler(culture);

    }

    return requete("/cultures.php", {
        method: "POST",
        body: JSON.stringify(donnees),
    });

}


// DELETE cultures.php?id=...
export async function supprimerCulture(id) {

    if (MODE_MOCK) {

        cultures = cultures.filter((culture) => culture.id_culture !== id);

        return simuler(null);

    }

    return requete(`/cultures.php?id=${id}`, { method: "DELETE" });

}


// =====================================
// PLANTATIONS
// =====================================

// GET plantations.php
export async function listerPlantations() {

    if (MODE_MOCK) {
        return simuler(plantations);
    }

    return requete("/plantations.php");

}


// POST plantations.php
export async function creerPlantation(donnees) {

    if (MODE_MOCK) {

        const plantation = {
            id_plantation: Date.now(),
            date_recolte_reelle: "",
            ...donnees,
        };

        plantations = [plantation, ...plantations];

        return simuler(plantation);

    }

    return requete("/plantations.php", {
        method: "POST",
        body: JSON.stringify(donnees),
    });

}


// =====================================
// ALERTES
// =====================================

// GET alertes.php
export async function listerAlertes() {

    if (MODE_MOCK) {
        return simuler(alertes);
    }

    return requete("/alertes.php");

}


// PATCH alertes.php?id=...
export async function modifierStatutAlerte(id, statut) {

    if (MODE_MOCK) {

        alertes = alertes.map((alerte) =>
            alerte.id_alerte === id ? { ...alerte, statut: statut } : alerte
        );

        return simuler(alertes.find((alerte) => alerte.id_alerte === id));

    }

    return requete(`/alertes.php?id=${id}`, {
        method: "PATCH",
        body: JSON.stringify({ statut: statut }),
    });

}


// PATCH alertes.php?action=marquer-lues
export async function marquerAlertesLues() {

    if (MODE_MOCK) {

        alertes = alertes.map((alerte) =>
            alerte.statut === "nouvelle" ? { ...alerte, statut: "lue" } : alerte
        );

        return simuler(alertes);

    }

    return requete("/alertes.php?action=marquer-lues", { method: "PATCH" });

}


// DELETE alertes.php?id=...
export async function supprimerAlerte(id) {

    if (MODE_MOCK) {

        alertes = alertes.filter((alerte) => alerte.id_alerte !== id);

        return simuler(null);

    }

    return requete(`/alertes.php?id=${id}`, { method: "DELETE" });

}


// =====================================
// UTILISATEUR
// =====================================

// GET profil.php
export async function recupererProfil() {

    if (MODE_MOCK) {
        return simuler(profil);
    }

    return requete("/profil.php");

}


// PUT profil.php
export async function modifierProfil(donnees) {

    if (MODE_MOCK) {

        profil = { ...profil, ...donnees };

        return simuler(profil);

    }

    return requete("/profil.php", {
        method: "PUT",
        body: JSON.stringify(donnees),
    });

}


// PUT profil_mot_de_passe.php
export async function modifierMotDePasse(donnees) {

    if (MODE_MOCK) {
        return simuler({ succes: true });
    }

    return requete("/profil_mot_de_passe.php", {
        method: "PUT",
        body: JSON.stringify(donnees),
    });

}


// GET profil_notifications.php
export async function recupererNotifications() {

    if (MODE_MOCK) {
        return simuler(notifications);
    }

    return requete("/profil_notifications.php");

}


// PUT profil_notifications.php
export async function modifierNotifications(donnees) {

    if (MODE_MOCK) {

        notifications = { ...notifications, ...donnees };

        return simuler(notifications);

    }

    return requete("/profil_notifications.php", {
        method: "PUT",
        body: JSON.stringify(donnees),
    });

}


// GET profil_preferences.php
export async function recupererPreferences() {

    if (MODE_MOCK) {
        return simuler(preferences);
    }

    return requete("/profil_preferences.php");

}


// PUT profil_preferences.php
export async function modifierPreferences(donnees) {

    if (MODE_MOCK) {

        preferences = { ...preferences, ...donnees };

        return simuler(preferences);

    }

    return requete("/profil_preferences.php", {
        method: "PUT",
        body: JSON.stringify(donnees),
    });

}
