import { useState, useEffect } from "react";

import {
    FaBell,
    FaUser,
    FaLock,
    FaSlidersH,
    FaSave,
    FaCheckCircle,
    FaTrash,
    FaExclamationTriangle,
} from "react-icons/fa";

import SidebarDashboard from "../components/layout/SidebarDashboard";

import {
    recupererProfil,
    modifierProfil as modifierProfilApi,
    modifierMotDePasse as modifierMotDePasseApi,
    recupererNotifications,
    modifierNotifications,
    recupererPreferences,
    modifierPreferences,
} from "../services/api";


// =====================================
// ONGLETS DE LA PAGE
// =====================================

const onglets = [
    { valeur: "profil", libelle: "Profil", icone: <FaUser /> },
    { valeur: "securite", libelle: "Sécurité", icone: <FaLock /> },
    { valeur: "notifications", libelle: "Notifications", icone: <FaBell /> },
    { valeur: "preferences", libelle: "Préférences", icone: <FaSlidersH /> },
];


// =====================================
// TYPES D'ALERTES CONFIGURABLES
// =====================================

const typesAlertes = [
    {
        cle: "maladie",
        libelle: "Maladies et ravageurs",
        description: "Alertes issues des diagnostics par intelligence artificielle.",
    },
    {
        cle: "meteo",
        libelle: "Conditions météo",
        description: "Fortes pluies, sécheresse ou températures extrêmes.",
    },
    {
        cle: "irrigation",
        libelle: "Irrigation",
        description: "Humidité du sol inférieure ou supérieure au seuil défini.",
    },
    {
        cle: "recolte",
        libelle: "Semis et récolte",
        description: "Rappels sur les périodes de semis et les dates de récolte.",
    },
    {
        cle: "resumeHebdo",
        libelle: "Résumé hebdomadaire",
        description: "Un récapitulatif de vos parcelles envoyé chaque lundi.",
    },
];


// =====================================
// INTERRUPTEUR RÉUTILISABLE
// =====================================

function Interrupteur({ actif, onChange }) {

    return (

        <button
            type="button"
            onClick={onChange}
            className={`w-12
                        h-7
                        shrink-0
                        rounded-full
                        flex
                        items-center
                        px-1
                        transition
                        ${actif ? "bg-green-700" : "bg-gray-300"}`}
        >

            <span
                className={`w-5
                            h-5
                            rounded-full
                            bg-white
                            shadow
                            transition
                            ${actif ? "translate-x-5" : "translate-x-0"}`}
            />

        </button>

    );
}


function Parametres() {

    const [ongletActif, setOngletActif] = useState("profil");
    const [message, setMessage] = useState("");
    const [erreur, setErreur] = useState("");
    const [erreurMotDePasse, setErreurMotDePasse] = useState("");

    const [profil, setProfil] = useState({
        nom: "",
        email: "",
        telephone: "",
        localisation: "",
        role: "agriculteur",
    });

    const [motsDePasse, setMotsDePasse] = useState({
        actuel: "",
        nouveau: "",
        confirmation: "",
    });

    const [notifications, setNotifications] = useState({
        canalEmail: false,
        canalSms: false,
        canalPush: false,
        maladie: false,
        meteo: false,
        irrigation: false,
        recolte: false,
        resumeHebdo: false,
    });

    const [preferences, setPreferences] = useState({
        langue: "fr",
        uniteSuperficie: "hectare",
        formatDate: "jj/mm/aaaa",
        seuilHumidite: 35,
        frequenceAnalyse: "quotidienne",
    });


    // =====================================
    // CHARGEMENT DES DONNÉES
    // =====================================

    useEffect(() => {

        async function charger() {

            try {

                const [donneesProfil, donneesNotifications, donneesPreferences] =
                    await Promise.all([
                        recupererProfil(),
                        recupererNotifications(),
                        recupererPreferences(),
                    ]);

                setProfil(donneesProfil);
                setNotifications(donneesNotifications);
                setPreferences(donneesPreferences);

            } catch {

                setErreur("Impossible de charger vos paramètres.");

            }

        }

        charger();

    }, []);


    // =====================================
    // MISE À JOUR DES CHAMPS
    // =====================================

    function modifierProfil(champ, valeur) {

        setProfil({ ...profil, [champ]: valeur });
        setMessage("");

    }

    function modifierMotDePasse(champ, valeur) {

        setMotsDePasse({ ...motsDePasse, [champ]: valeur });
        setErreurMotDePasse("");

    }

    function basculerNotification(cle) {

        setNotifications({ ...notifications, [cle]: !notifications[cle] });
        setMessage("");

    }

    function modifierPreference(champ, valeur) {

        setPreferences({ ...preferences, [champ]: valeur });
        setMessage("");

    }


    // =====================================
    // ENREGISTREMENT
    // =====================================

    async function enregistrer() {

        try {

            if (ongletActif === "profil") {

                await modifierProfilApi(profil);

            } else if (ongletActif === "notifications") {

                await modifierNotifications(notifications);

            } else {

                await modifierPreferences(preferences);

            }

            setErreur("");
            setMessage("Vos modifications ont été enregistrées.");

        } catch {

            setMessage("");
            setErreur("L'enregistrement a échoué.");

        }

    }

    async function enregistrerMotDePasse() {

        if (
            motsDePasse.actuel === "" ||
            motsDePasse.nouveau === "" ||
            motsDePasse.confirmation === ""
        ) {

            setErreurMotDePasse("Veuillez remplir tous les champs.");
            return;

        }

        if (motsDePasse.nouveau.length < 8) {

            setErreurMotDePasse(
                "Le nouveau mot de passe doit contenir au moins 8 caractères."
            );
            return;

        }

        if (motsDePasse.nouveau !== motsDePasse.confirmation) {

            setErreurMotDePasse("Les deux mots de passe ne correspondent pas.");
            return;

        }

        try {

            await modifierMotDePasseApi({
                actuel: motsDePasse.actuel,
                nouveau: motsDePasse.nouveau,
            });

            setErreurMotDePasse("");
            setMotsDePasse({ actuel: "", nouveau: "", confirmation: "" });
            setMessage("Votre mot de passe a été modifié.");

        } catch {

            setErreurMotDePasse("La modification du mot de passe a échoué.");

        }

    }


    // Classes communes aux champs de formulaire

    const classeChamp = `w-full
                         px-4
                         py-3
                         rounded-xl
                         border
                         border-gray-200
                         text-gray-700
                         focus:outline-none
                         focus:border-green-600`;

    const classeLabel = `block
                         text-sm
                         font-semibold
                         text-gray-700
                         mb-2`;


    return (

        <div className="min-h-screen bg-gray-50 flex">


            <SidebarDashboard />


            {/* =====================================
                CONTENU PRINCIPAL
            ====================================== */}

            <main className="flex-1 p-6 md:p-8">


                {/* =====================================
                    EN-TÊTE
                ====================================== */}

                <div className="mb-8">

                    <p className="text-gray-500">
                        Mon compte
                    </p>

                    <h2
                        className="text-3xl
                                   font-bold
                                   text-gray-800"
                    >
                        Paramètres
                    </h2>

                    <p className="text-gray-500 mt-1">

                        Gérez votre profil, votre sécurité et vos préférences.

                    </p>

                </div>


                {/* =====================================
                    MESSAGE DE CONFIRMATION
                ====================================== */}

                {message !== "" && (

                    <div
                        className="flex
                                   items-center
                                   gap-3
                                   p-4
                                   mb-6
                                   rounded-xl
                                   bg-green-50
                                   border
                                   border-green-200
                                   text-green-700"
                    >

                        <FaCheckCircle />

                        <span className="text-sm font-semibold">
                            {message}
                        </span>

                    </div>

                )}


                {/* Message d'erreur */}

                {erreur !== "" && (

                    <div
                        className="p-4
                                   mb-6
                                   rounded-xl
                                   bg-red-50
                                   border
                                   border-red-200
                                   text-sm
                                   font-semibold
                                   text-red-700"
                    >
                        {erreur}
                    </div>

                )}


                {/* =====================================
                    ONGLETS
                ====================================== */}

                <div className="flex flex-wrap gap-2 mb-6">

                    {onglets.map((onglet) => (

                        <button
                            key={onglet.valeur}
                            onClick={() => {
                                setOngletActif(onglet.valeur);
                                setMessage("");
                            }}
                            className={`flex
                                        items-center
                                        gap-2
                                        px-5
                                        py-3
                                        rounded-xl
                                        text-sm
                                        font-semibold
                                        border
                                        transition
                                        ${ongletActif === onglet.valeur
                                    ? "bg-green-700 text-white border-green-700"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-green-600"
                                }`}
                        >

                            {onglet.icone}

                            <span>
                                {onglet.libelle}
                            </span>

                        </button>

                    ))}

                </div>


                {/* =====================================
                    ONGLET PROFIL
                ====================================== */}

                {ongletActif === "profil" && (

                    <div className="space-y-6">

                        <div
                            className="bg-white
                                       rounded-2xl
                                       p-6
                                       border
                                       border-gray-100
                                       shadow-sm"
                        >

                            <h3
                                className="text-xl
                                           font-bold
                                           text-gray-800"
                            >
                                Informations personnelles
                            </h3>

                            <p className="text-sm text-gray-500 mt-1 mb-6">
                                Ces informations apparaissent sur votre compte.
                            </p>


                            {/* Avatar */}

                            <div className="flex items-center gap-4 mb-6">

                                <div
                                    className="w-16
                                               h-16
                                               rounded-2xl
                                               bg-green-700
                                               text-white
                                               text-2xl
                                               font-bold
                                               flex
                                               items-center
                                               justify-center"
                                >
                                    {profil.nom.charAt(0)}
                                </div>

                                <div>

                                    <p className="font-semibold text-gray-800">
                                        {profil.nom}
                                    </p>

                                    <p className="text-sm text-gray-500 capitalize">
                                        {profil.role}
                                    </p>

                                </div>

                            </div>


                            <div
                                className="grid
                                           grid-cols-1
                                           md:grid-cols-2
                                           gap-5"
                            >

                                <div>

                                    <label className={classeLabel}>
                                        Nom complet
                                    </label>

                                    <input
                                        type="text"
                                        value={profil.nom}
                                        onChange={(e) => modifierProfil("nom", e.target.value)}
                                        className={classeChamp}
                                    />

                                </div>

                                <div>

                                    <label className={classeLabel}>
                                        Adresse email
                                    </label>

                                    <input
                                        type="email"
                                        value={profil.email}
                                        onChange={(e) => modifierProfil("email", e.target.value)}
                                        className={classeChamp}
                                    />

                                </div>

                                <div>

                                    <label className={classeLabel}>
                                        Téléphone
                                    </label>

                                    <input
                                        type="tel"
                                        value={profil.telephone}
                                        onChange={(e) =>
                                            modifierProfil("telephone", e.target.value)
                                        }
                                        className={classeChamp}
                                    />

                                </div>

                                <div>

                                    <label className={classeLabel}>
                                        Localisation
                                    </label>

                                    <input
                                        type="text"
                                        value={profil.localisation}
                                        onChange={(e) =>
                                            modifierProfil("localisation", e.target.value)
                                        }
                                        className={classeChamp}
                                    />

                                </div>

                                <div>

                                    <label className={classeLabel}>
                                        Rôle
                                    </label>

                                    <select
                                        value={profil.role}
                                        onChange={(e) => modifierProfil("role", e.target.value)}
                                        className={classeChamp}
                                    >

                                        <option value="agriculteur">
                                            Agriculteur
                                        </option>

                                        <option value="technicien">
                                            Technicien agricole
                                        </option>

                                        <option value="administrateur">
                                            Administrateur
                                        </option>

                                    </select>

                                </div>

                            </div>


                            <button
                                onClick={enregistrer}
                                className="flex
                                           items-center
                                           gap-2
                                           px-5
                                           py-3
                                           mt-6
                                           rounded-xl
                                           bg-green-700
                                           text-white
                                           font-semibold
                                           hover:bg-green-800
                                           transition"
                            >

                                <FaSave />

                                <span>
                                    Enregistrer les modifications
                                </span>

                            </button>

                        </div>


                        {/* =====================================
                            ZONE DANGEREUSE
                        ====================================== */}

                        <div
                            className="bg-white
                                       rounded-2xl
                                       p-6
                                       border
                                       border-red-200
                                       shadow-sm"
                        >

                            <div className="flex items-start gap-3">

                                <div
                                    className="w-10
                                               h-10
                                               shrink-0
                                               rounded-xl
                                               bg-red-100
                                               text-red-600
                                               flex
                                               items-center
                                               justify-center"
                                >
                                    <FaExclamationTriangle />
                                </div>

                                <div>

                                    <h3 className="text-lg font-bold text-red-700">
                                        Supprimer mon compte
                                    </h3>

                                    <p className="text-sm text-red-600 mt-1">

                                        Cette action est irréversible. Vos parcelles, plantations
                                        et diagnostics seront définitivement supprimés.

                                    </p>

                                    <button
                                        className="flex
                                                   items-center
                                                   gap-2
                                                   px-5
                                                   py-3
                                                   mt-4
                                                   rounded-xl
                                                   bg-red-600
                                                   text-white
                                                   font-semibold
                                                   hover:bg-red-700
                                                   transition"
                                    >

                                        <FaTrash />

                                        <span>
                                            Supprimer définitivement
                                        </span>

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )}


                {/* =====================================
                    ONGLET SÉCURITÉ
                ====================================== */}

                {ongletActif === "securite" && (

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <h3
                            className="text-xl
                                       font-bold
                                       text-gray-800"
                        >
                            Modifier le mot de passe
                        </h3>

                        <p className="text-sm text-gray-500 mt-1 mb-6">
                            Utilisez au moins 8 caractères.
                        </p>


                        {erreurMotDePasse !== "" && (

                            <div
                                className="flex
                                           items-center
                                           gap-3
                                           p-4
                                           mb-6
                                           rounded-xl
                                           bg-red-50
                                           border
                                           border-red-200
                                           text-red-700"
                            >

                                <FaExclamationTriangle />

                                <span className="text-sm font-semibold">
                                    {erreurMotDePasse}
                                </span>

                            </div>

                        )}


                        <div className="max-w-md space-y-5">

                            <div>

                                <label className={classeLabel}>
                                    Mot de passe actuel
                                </label>

                                <input
                                    type="password"
                                    value={motsDePasse.actuel}
                                    onChange={(e) =>
                                        modifierMotDePasse("actuel", e.target.value)
                                    }
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Nouveau mot de passe
                                </label>

                                <input
                                    type="password"
                                    value={motsDePasse.nouveau}
                                    onChange={(e) =>
                                        modifierMotDePasse("nouveau", e.target.value)
                                    }
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Confirmer le nouveau mot de passe
                                </label>

                                <input
                                    type="password"
                                    value={motsDePasse.confirmation}
                                    onChange={(e) =>
                                        modifierMotDePasse("confirmation", e.target.value)
                                    }
                                    className={classeChamp}
                                />

                            </div>

                        </div>


                        <button
                            onClick={enregistrerMotDePasse}
                            className="flex
                                       items-center
                                       gap-2
                                       px-5
                                       py-3
                                       mt-6
                                       rounded-xl
                                       bg-green-700
                                       text-white
                                       font-semibold
                                       hover:bg-green-800
                                       transition"
                        >

                            <FaLock />

                            <span>
                                Mettre à jour le mot de passe
                            </span>

                        </button>

                    </div>

                )}


                {/* =====================================
                    ONGLET NOTIFICATIONS
                ====================================== */}

                {ongletActif === "notifications" && (

                    <div className="space-y-6">

                        {/* Canaux de réception */}

                        <div
                            className="bg-white
                                       rounded-2xl
                                       p-6
                                       border
                                       border-gray-100
                                       shadow-sm"
                        >

                            <h3
                                className="text-xl
                                           font-bold
                                           text-gray-800"
                            >
                                Canaux de réception
                            </h3>

                            <p className="text-sm text-gray-500 mt-1 mb-6">
                                Choisissez comment vous souhaitez être averti.
                            </p>


                            <div className="space-y-3">

                                <div
                                    className="flex
                                               items-center
                                               justify-between
                                               gap-4
                                               p-4
                                               rounded-xl
                                               border
                                               border-gray-100
                                               bg-gray-50"
                                >

                                    <div>

                                        <p className="font-semibold text-gray-800">
                                            Par email
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Envoyé à {profil.email}
                                        </p>

                                    </div>

                                    <Interrupteur
                                        actif={notifications.canalEmail}
                                        onChange={() => basculerNotification("canalEmail")}
                                    />

                                </div>


                                <div
                                    className="flex
                                               items-center
                                               justify-between
                                               gap-4
                                               p-4
                                               rounded-xl
                                               border
                                               border-gray-100
                                               bg-gray-50"
                                >

                                    <div>

                                        <p className="font-semibold text-gray-800">
                                            Par SMS
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Envoyé au {profil.telephone}
                                        </p>

                                    </div>

                                    <Interrupteur
                                        actif={notifications.canalSms}
                                        onChange={() => basculerNotification("canalSms")}
                                    />

                                </div>


                                <div
                                    className="flex
                                               items-center
                                               justify-between
                                               gap-4
                                               p-4
                                               rounded-xl
                                               border
                                               border-gray-100
                                               bg-gray-50"
                                >

                                    <div>

                                        <p className="font-semibold text-gray-800">
                                            Notifications dans l'application
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Affichées dans le centre d'alertes.
                                        </p>

                                    </div>

                                    <Interrupteur
                                        actif={notifications.canalPush}
                                        onChange={() => basculerNotification("canalPush")}
                                    />

                                </div>

                            </div>

                        </div>


                        {/* Types d'alertes */}

                        <div
                            className="bg-white
                                       rounded-2xl
                                       p-6
                                       border
                                       border-gray-100
                                       shadow-sm"
                        >

                            <h3
                                className="text-xl
                                           font-bold
                                           text-gray-800"
                            >
                                Types d'alertes
                            </h3>

                            <p className="text-sm text-gray-500 mt-1 mb-6">
                                Activez uniquement les alertes qui vous intéressent.
                            </p>


                            <div className="space-y-3">

                                {typesAlertes.map((type) => (

                                    <div
                                        key={type.cle}
                                        className="flex
                                                   items-center
                                                   justify-between
                                                   gap-4
                                                   p-4
                                                   rounded-xl
                                                   border
                                                   border-gray-100
                                                   bg-gray-50"
                                    >

                                        <div>

                                            <p className="font-semibold text-gray-800">
                                                {type.libelle}
                                            </p>

                                            <p className="text-sm text-gray-500 mt-1">
                                                {type.description}
                                            </p>

                                        </div>

                                        <Interrupteur
                                            actif={notifications[type.cle]}
                                            onChange={() => basculerNotification(type.cle)}
                                        />

                                    </div>

                                ))}

                            </div>


                            <button
                                onClick={enregistrer}
                                className="flex
                                           items-center
                                           gap-2
                                           px-5
                                           py-3
                                           mt-6
                                           rounded-xl
                                           bg-green-700
                                           text-white
                                           font-semibold
                                           hover:bg-green-800
                                           transition"
                            >

                                <FaSave />

                                <span>
                                    Enregistrer les préférences
                                </span>

                            </button>

                        </div>

                    </div>

                )}


                {/* =====================================
                    ONGLET PRÉFÉRENCES
                ====================================== */}

                {ongletActif === "preferences" && (

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <h3
                            className="text-xl
                                       font-bold
                                       text-gray-800"
                        >
                            Préférences de l'application
                        </h3>

                        <p className="text-sm text-gray-500 mt-1 mb-6">
                            Affichage des données et suivi de vos parcelles.
                        </p>


                        <div
                            className="grid
                                       grid-cols-1
                                       md:grid-cols-2
                                       gap-5"
                        >

                            <div>

                                <label className={classeLabel}>
                                    Langue
                                </label>

                                <select
                                    value={preferences.langue}
                                    onChange={(e) =>
                                        modifierPreference("langue", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    <option value="fr">
                                        Français
                                    </option>

                                    <option value="en">
                                        Anglais
                                    </option>

                                </select>

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Unité de superficie
                                </label>

                                <select
                                    value={preferences.uniteSuperficie}
                                    onChange={(e) =>
                                        modifierPreference("uniteSuperficie", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    <option value="hectare">
                                        Hectare (ha)
                                    </option>

                                    <option value="metre">
                                        Mètre carré (m²)
                                    </option>

                                </select>

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Format de date
                                </label>

                                <select
                                    value={preferences.formatDate}
                                    onChange={(e) =>
                                        modifierPreference("formatDate", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    <option value="jj/mm/aaaa">
                                        JJ/MM/AAAA
                                    </option>

                                    <option value="aaaa-mm-jj">
                                        AAAA-MM-JJ
                                    </option>

                                </select>

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Fréquence d'analyse automatique
                                </label>

                                <select
                                    value={preferences.frequenceAnalyse}
                                    onChange={(e) =>
                                        modifierPreference("frequenceAnalyse", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    <option value="quotidienne">
                                        Quotidienne
                                    </option>

                                    <option value="hebdomadaire">
                                        Hebdomadaire
                                    </option>

                                    <option value="manuelle">
                                        Manuelle uniquement
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* Seuil d'humidité */}

                        <div className="mt-6">

                            <label className={classeLabel}>
                                Seuil d'alerte d'humidité du sol : {preferences.seuilHumidite} %
                            </label>

                            <input
                                type="range"
                                min="10"
                                max="80"
                                value={preferences.seuilHumidite}
                                onChange={(e) =>
                                    modifierPreference("seuilHumidite", Number(e.target.value))
                                }
                                className="w-full max-w-md accent-green-700"
                            />

                            <p className="text-sm text-gray-500 mt-2">

                                Une alerte est déclenchée lorsque l'humidité passe sous ce seuil.

                            </p>

                        </div>


                        <button
                            onClick={enregistrer}
                            className="flex
                                       items-center
                                       gap-2
                                       px-5
                                       py-3
                                       mt-6
                                       rounded-xl
                                       bg-green-700
                                       text-white
                                       font-semibold
                                       hover:bg-green-800
                                       transition"
                        >

                            <FaSave />

                            <span>
                                Enregistrer les préférences
                            </span>

                        </button>

                    </div>

                )}

            </main>

        </div>

    );
}

export default Parametres;
