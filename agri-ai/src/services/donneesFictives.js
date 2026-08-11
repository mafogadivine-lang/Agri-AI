// =====================================
// DONNÉES DE DÉMONSTRATION
// =====================================
//
// Ces données simulent ce que renverra le back-end.
// Elles ne sont utilisées que tant que MODE_MOCK vaut true dans api.js.
// Une fois le back-end branché, ce fichier peut être supprimé.
// =====================================


export const parcellesFictives = [
    {
        id_parcelle: 1,
        nom: "Parcelle A",
        superficie: 2.5,
        type_sol: "argileux",
        localisation: "Nkolbisson, Yaoundé",
        cultures_en_cours: ["Maïs"],
    },
    {
        id_parcelle: 2,
        nom: "Parcelle B",
        superficie: 0.9,
        type_sol: "limoneux",
        localisation: "Nkolbisson, Yaoundé",
        cultures_en_cours: [],
    },
    {
        id_parcelle: 3,
        nom: "Parcelle C",
        superficie: 4.0,
        type_sol: "humifere",
        localisation: "Mbalmayo, Centre",
        cultures_en_cours: ["Cacao"],
    },
    {
        id_parcelle: 4,
        nom: "Parcelle D",
        superficie: 1.8,
        type_sol: "sableux",
        localisation: "Mbalmayo, Centre",
        cultures_en_cours: ["Manioc"],
    },
    {
        id_parcelle: 5,
        nom: "Parcelle E",
        superficie: 3.2,
        type_sol: "lateritique",
        localisation: "Obala, Centre",
        cultures_en_cours: [],
    },
];


export const culturesFictives = [
    {
        id_culture: 1,
        nom: "Maïs",
        type_culture: "cereale",
        duree_cycle: 120,
        besoin_eau: "moyen",
        plantations_en_cours: 2,
    },
    {
        id_culture: 2,
        nom: "Cacao",
        type_culture: "rente",
        duree_cycle: 210,
        besoin_eau: "eleve",
        plantations_en_cours: 1,
    },
    {
        id_culture: 3,
        nom: "Manioc",
        type_culture: "tubercule",
        duree_cycle: 300,
        besoin_eau: "faible",
        plantations_en_cours: 1,
    },
    {
        id_culture: 4,
        nom: "Tomate",
        type_culture: "maraichage",
        duree_cycle: 95,
        besoin_eau: "eleve",
        plantations_en_cours: 0,
    },
    {
        id_culture: 5,
        nom: "Arachide",
        type_culture: "legumineuse",
        duree_cycle: 110,
        besoin_eau: "moyen",
        plantations_en_cours: 0,
    },
    {
        id_culture: 6,
        nom: "Plantain",
        type_culture: "fruitiere",
        duree_cycle: 330,
        besoin_eau: "eleve",
        plantations_en_cours: 0,
    },
];


export const plantationsFictives = [
    {
        id_plantation: 1,
        culture: "Maïs",
        type_culture: "Céréale",
        parcelle: "Parcelle A",
        superficie: 2.5,
        saison: "Saison des pluies 2026",
        date_semis: "2026-04-12",
        date_recolte_prevue: "2026-08-25",
        date_recolte_reelle: "",
        statut: "en_cours",
    },
    {
        id_plantation: 2,
        culture: "Cacao",
        type_culture: "Culture de rente",
        parcelle: "Parcelle C",
        superficie: 4.0,
        saison: "Saison des pluies 2026",
        date_semis: "2026-03-05",
        date_recolte_prevue: "2026-09-30",
        date_recolte_reelle: "",
        statut: "en_cours",
    },
    {
        id_plantation: 3,
        culture: "Manioc",
        type_culture: "Tubercule",
        parcelle: "Parcelle D",
        superficie: 1.8,
        saison: "Saison des pluies 2026",
        date_semis: "2026-05-20",
        date_recolte_prevue: "2026-12-15",
        date_recolte_reelle: "",
        statut: "en_cours",
    },
    {
        id_plantation: 4,
        culture: "Tomate",
        type_culture: "Maraîchage",
        parcelle: "Parcelle B",
        superficie: 0.9,
        saison: "Saison sèche 2026",
        date_semis: "2026-01-15",
        date_recolte_prevue: "2026-04-20",
        date_recolte_reelle: "2026-04-18",
        statut: "recoltee",
    },
    {
        id_plantation: 5,
        culture: "Maïs",
        type_culture: "Céréale",
        parcelle: "Parcelle E",
        superficie: 3.2,
        saison: "Saison sèche 2026",
        date_semis: "2025-11-10",
        date_recolte_prevue: "2026-03-01",
        date_recolte_reelle: "2026-03-06",
        statut: "recoltee",
    },
    {
        id_plantation: 6,
        culture: "Arachide",
        type_culture: "Légumineuse",
        parcelle: "Parcelle A",
        superficie: 1.2,
        saison: "Saison sèche 2027",
        date_semis: "2026-10-01",
        date_recolte_prevue: "2027-01-20",
        date_recolte_reelle: "",
        statut: "planifiee",
    },
];


export const alertesFictives = [
    {
        id_alerte: 1,
        type_alerte: "maladie",
        titre: "Maladie détectée",
        message:
            "L'analyse IA a détecté une probable cercosporiose sur les feuilles. Un traitement fongicide est recommandé sous 48h.",
        niveau: "critique",
        statut: "nouvelle",
        date_creation: "Aujourd'hui, 08:15",
        parcelle: "Parcelle C",
        culture: "Cacao",
    },
    {
        id_alerte: 2,
        type_alerte: "irrigation",
        titre: "Manque d'arrosage",
        message:
            "Le niveau d'humidité du sol est inférieur au seuil recommandé depuis 3 jours.",
        niveau: "avertissement",
        statut: "nouvelle",
        date_creation: "Aujourd'hui, 07:40",
        parcelle: "Parcelle A",
        culture: "Maïs",
    },
    {
        id_alerte: 3,
        type_alerte: "meteo",
        titre: "Fortes pluies annoncées",
        message:
            "Des précipitations importantes sont prévues dans les 24 prochaines heures. Reportez les traitements phytosanitaires.",
        niveau: "avertissement",
        statut: "nouvelle",
        date_creation: "Aujourd'hui, 06:00",
        parcelle: "Parcelle B",
        culture: "Maïs",
    },
    {
        id_alerte: 4,
        type_alerte: "recolte",
        titre: "Période de semis dépassée",
        message:
            "La période recommandée pour le semis est dépassée de 6 jours sur cette parcelle.",
        niveau: "avertissement",
        statut: "lue",
        date_creation: "Hier, 17:20",
        parcelle: "Parcelle D",
        culture: "Cacao",
    },
    {
        id_alerte: 5,
        type_alerte: "intervention",
        titre: "Intervention enregistrée",
        message: "Une opération d'apport d'engrais a bien été enregistrée.",
        niveau: "information",
        statut: "lue",
        date_creation: "Hier, 11:05",
        parcelle: "Parcelle B",
        culture: "Maïs",
    },
    {
        id_alerte: 6,
        type_alerte: "recolte",
        titre: "Récolte proche",
        message:
            "La date de récolte prévue approche. Pensez à préparer la main-d'œuvre et le stockage.",
        niveau: "information",
        statut: "lue",
        date_creation: "02/08/2026",
        parcelle: "Parcelle E",
        culture: "Maïs",
    },
    {
        id_alerte: 7,
        type_alerte: "maladie",
        titre: "Présence de ravageurs",
        message:
            "Des chenilles légionnaires ont été identifiées. Un traitement a été appliqué le 01/08.",
        niveau: "critique",
        statut: "resolue",
        date_creation: "31/07/2026",
        parcelle: "Parcelle A",
        culture: "Maïs",
    },
    {
        id_alerte: 8,
        type_alerte: "irrigation",
        titre: "Excès d'humidité",
        message:
            "Le taux d'humidité du sol était trop élevé. La situation est revenue à la normale.",
        niveau: "avertissement",
        statut: "resolue",
        date_creation: "29/07/2026",
        parcelle: "Parcelle C",
        culture: "Cacao",
    },
];


export const profilFictif = {
    id_user: 1,
    nom: "Jean Agriculteur",
    email: "jean.agriculteur@agri-ai.cm",
    telephone: "+237 6 99 00 11 22",
    localisation: "Yaoundé, Centre",
    role: "agriculteur",
};


export const notificationsFictives = {
    canalEmail: true,
    canalSms: false,
    canalPush: true,
    maladie: true,
    meteo: true,
    irrigation: true,
    recolte: false,
    resumeHebdo: true,
};


export const preferencesFictives = {
    langue: "fr",
    uniteSuperficie: "hectare",
    formatDate: "jj/mm/aaaa",
    seuilHumidite: 35,
    frequenceAnalyse: "quotidienne",
};
