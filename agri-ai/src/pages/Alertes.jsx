import { useState, useEffect } from "react";

import {
    FaHistory,
    FaBell,
    FaBug,
    FaCloudRain,
    FaTint,
    FaSeedling,
    FaCheck,
    FaTrash,
    FaSearch,
    FaCheckDouble,
} from "react-icons/fa";

import SidebarDashboard from "../components/layout/SidebarDashboard";

import {
    listerAlertes,
    modifierStatutAlerte,
    marquerAlertesLues,
    supprimerAlerte as supprimerAlerteApi,
} from "../services/api";


// =====================================
// FILTRES DISPONIBLES
// =====================================

const filtresNiveau = [
    { valeur: "tous", libelle: "Tous les niveaux" },
    { valeur: "critique", libelle: "Critique" },
    { valeur: "avertissement", libelle: "Avertissement" },
    { valeur: "information", libelle: "Information" },
];

const filtresStatut = [
    { valeur: "tous", libelle: "Toutes" },
    { valeur: "nouvelle", libelle: "Nouvelles" },
    { valeur: "lue", libelle: "Lues" },
    { valeur: "resolue", libelle: "Résolues" },
];


// =====================================
// COULEURS SELON LE NIVEAU
// =====================================

function couleursNiveau(niveau) {

    if (niveau === "critique") {

        return {
            container: "bg-red-50 border-red-200",
            titre: "text-red-700",
            texte: "text-red-600",
            badge: "bg-red-100 text-red-700",
            icone: "bg-red-100 text-red-600",
        };

    }

    if (niveau === "avertissement") {

        return {
            container: "bg-yellow-50 border-yellow-200",
            titre: "text-yellow-700",
            texte: "text-yellow-600",
            badge: "bg-yellow-100 text-yellow-700",
            icone: "bg-yellow-100 text-yellow-600",
        };

    }

    return {
        container: "bg-green-50 border-green-200",
        titre: "text-green-700",
        texte: "text-green-600",
        badge: "bg-green-100 text-green-700",
        icone: "bg-green-100 text-green-600",
    };

}


// =====================================
// ICÔNE SELON LE TYPE D'ALERTE
// =====================================

function iconeType(type) {

    if (type === "maladie") {
        return <FaBug />;
    }

    if (type === "meteo") {
        return <FaCloudRain />;
    }

    if (type === "irrigation") {
        return <FaTint />;
    }

    if (type === "recolte") {
        return <FaSeedling />;
    }

    return <FaHistory />;

}


function Alertes() {

    const [alertes, setAlertes] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");
    const [filtreNiveau, setFiltreNiveau] = useState("tous");
    const [filtreStatut, setFiltreStatut] = useState("tous");
    const [recherche, setRecherche] = useState("");


    // =====================================
    // CHARGEMENT DES DONNÉES
    // =====================================

    useEffect(() => {

        async function charger() {

            try {

                const donnees = await listerAlertes();
                setAlertes(donnees);

            } catch {

                setErreur("Impossible de charger les alertes.");

            } finally {

                setChargement(false);

            }

        }

        charger();

    }, []);


    // =====================================
    // ACTIONS SUR LES ALERTES
    // =====================================

    async function changerStatut(id, statut) {

        try {

            await modifierStatutAlerte(id, statut);

            setAlertes(
                alertes.map((alerte) =>
                    alerte.id_alerte === id ? { ...alerte, statut: statut } : alerte
                )
            );

        } catch {

            setErreur("La mise à jour de l'alerte a échoué.");

        }

    }

    async function retirerAlerte(id) {

        try {

            await supprimerAlerteApi(id);

            setAlertes(alertes.filter((alerte) => alerte.id_alerte !== id));

        } catch {

            setErreur("La suppression de l'alerte a échoué.");

        }

    }

    async function toutMarquerCommeLu() {

        try {

            const donnees = await marquerAlertesLues();
            setAlertes(donnees);

        } catch {

            setErreur("La mise à jour des alertes a échoué.");

        }

    }


    // =====================================
    // STATISTIQUES
    // =====================================

    const nombreTotal = alertes.length;

    const nombreCritiques = alertes.filter(
        (alerte) => alerte.niveau === "critique" && alerte.statut !== "resolue"
    ).length;

    const nombreNouvelles = alertes.filter(
        (alerte) => alerte.statut === "nouvelle"
    ).length;

    const nombreResolues = alertes.filter(
        (alerte) => alerte.statut === "resolue"
    ).length;


    // =====================================
    // APPLICATION DES FILTRES
    // =====================================

    const alertesFiltrees = alertes.filter((alerte) => {

        const niveauOk =
            filtreNiveau === "tous" || alerte.niveau === filtreNiveau;

        const statutOk =
            filtreStatut === "tous" || alerte.statut === filtreStatut;

        const texte = recherche.trim().toLowerCase();

        const rechercheOk =
            texte === "" ||
            alerte.titre.toLowerCase().includes(texte) ||
            alerte.message.toLowerCase().includes(texte) ||
            alerte.parcelle.toLowerCase().includes(texte);

        return niveauOk && statutOk && rechercheOk;

    });


    return (

        <div className="min-h-screen bg-gray-50 flex">


            <SidebarDashboard nombreAlertes={nombreNouvelles} />


            {/* =====================================
                CONTENU PRINCIPAL
            ====================================== */}

            <main className="flex-1 p-6 md:p-8">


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
                    EN-TÊTE
                ====================================== */}

                <div
                    className="flex
                               flex-col
                               md:flex-row
                               md:items-center
                               md:justify-between
                               gap-4
                               mb-8"
                >

                    <div>

                        <p className="text-gray-500">
                            Mes alertes
                        </p>

                        <h2
                            className="text-3xl
                                       font-bold
                                       text-gray-800"
                        >

                            Centre d'alertes

                        </h2>

                        <p className="text-gray-500 mt-1">

                            Suivez les situations qui nécessitent votre attention.

                        </p>

                    </div>


                    {/* Tout marquer comme lu */}

                    <button
                        onClick={toutMarquerCommeLu}
                        disabled={nombreNouvelles === 0}
                        className="flex
                                   items-center
                                   justify-center
                                   gap-2
                                   px-5
                                   py-3
                                   rounded-xl
                                   bg-green-700
                                   text-white
                                   font-semibold
                                   hover:bg-green-800
                                   disabled:bg-gray-300
                                   disabled:cursor-not-allowed
                                   transition"
                    >

                        <FaCheckDouble />

                        <span>
                            Tout marquer comme lu
                        </span>

                    </button>

                </div>


                {/* =====================================
                    RÉSUMÉ DES ALERTES
                ====================================== */}

                <div
                    className="grid
                               grid-cols-1
                               sm:grid-cols-2
                               lg:grid-cols-4
                               gap-5
                               mb-8"
                >

                    {/* Total */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Total
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-gray-800
                                       mt-2"
                        >
                            {nombreTotal}
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Alertes enregistrées
                        </p>

                    </div>


                    {/* Critiques */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Critiques
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-red-600
                                       mt-2"
                        >
                            {nombreCritiques}
                        </h3>

                        <p className="text-sm text-red-500 mt-2">
                            Action urgente requise
                        </p>

                    </div>


                    {/* Nouvelles */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Non lues
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-yellow-600
                                       mt-2"
                        >
                            {nombreNouvelles}
                        </h3>

                        <p className="text-sm text-yellow-600 mt-2">
                            À consulter
                        </p>

                    </div>


                    {/* Résolues */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Résolues
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-green-700
                                       mt-2"
                        >
                            {nombreResolues}
                        </h3>

                        <p className="text-sm text-green-600 mt-2">
                            Situations traitées
                        </p>

                    </div>

                </div>


                {/* =====================================
                    FILTRES ET RECHERCHE
                ====================================== */}

                <div
                    className="bg-white
                               rounded-2xl
                               p-6
                               border
                               border-gray-100
                               shadow-sm
                               mb-8"
                >

                    {/* Recherche */}

                    <div className="relative mb-5">

                        <span
                            className="absolute
                                       left-4
                                       top-1/2
                                       -translate-y-1/2
                                       text-gray-400"
                        >
                            <FaSearch />
                        </span>

                        <input
                            type="text"
                            value={recherche}
                            onChange={(e) => setRecherche(e.target.value)}
                            placeholder="Rechercher une alerte, une parcelle..."
                            className="w-full
                                       pl-11
                                       pr-4
                                       py-3
                                       rounded-xl
                                       border
                                       border-gray-200
                                       text-gray-700
                                       focus:outline-none
                                       focus:border-green-600"
                        />

                    </div>


                    {/* Filtre par statut */}

                    <div className="flex flex-wrap gap-2 mb-4">

                        {filtresStatut.map((filtre) => (

                            <button
                                key={filtre.valeur}
                                onClick={() => setFiltreStatut(filtre.valeur)}
                                className={`px-4
                                            py-2
                                            rounded-xl
                                            text-sm
                                            font-semibold
                                            border
                                            transition
                                            ${filtreStatut === filtre.valeur
                                        ? "bg-green-700 text-white border-green-700"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-green-600"
                                    }`}
                            >
                                {filtre.libelle}
                            </button>

                        ))}

                    </div>


                    {/* Filtre par niveau */}

                    <div className="flex flex-wrap gap-2">

                        {filtresNiveau.map((filtre) => (

                            <button
                                key={filtre.valeur}
                                onClick={() => setFiltreNiveau(filtre.valeur)}
                                className={`px-4
                                            py-2
                                            rounded-xl
                                            text-sm
                                            font-semibold
                                            border
                                            transition
                                            ${filtreNiveau === filtre.valeur
                                        ? "bg-gray-800 text-white border-gray-800"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-800"
                                    }`}
                            >
                                {filtre.libelle}
                            </button>

                        ))}

                    </div>

                </div>


                {/* =====================================
                    LISTE DES ALERTES
                ====================================== */}

                <div
                    className="bg-white
                               rounded-2xl
                               p-6
                               border
                               border-gray-100
                               shadow-sm"
                >

                    <div
                        className="flex
                                   items-center
                                   justify-between
                                   mb-6"
                    >

                        <div>

                            <h3
                                className="text-xl
                                           font-bold
                                           text-gray-800"
                            >
                                Liste des alertes
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">

                                {alertesFiltrees.length} alerte(s) affichée(s)

                            </p>

                        </div>

                        <div
                            className="w-10
                                       h-10
                                       rounded-xl
                                       bg-red-100
                                       text-red-600
                                       flex
                                       items-center
                                       justify-center"
                        >
                            <FaBell />
                        </div>

                    </div>


                    {/* Chargement en cours */}

                    {chargement && (

                        <div className="py-12 text-center text-gray-500">
                            Chargement des alertes...
                        </div>

                    )}


                    {/* Aucune alerte */}

                    {!chargement && alertesFiltrees.length === 0 && (

                        <div className="py-12 text-center">

                            <div
                                className="w-16
                                           h-16
                                           mx-auto
                                           rounded-2xl
                                           bg-gray-100
                                           text-gray-400
                                           flex
                                           items-center
                                           justify-center
                                           text-2xl
                                           mb-4"
                            >
                                <FaBell />
                            </div>

                            <h4 className="font-semibold text-gray-700">
                                Aucune alerte à afficher
                            </h4>

                            <p className="text-sm text-gray-500 mt-1">
                                Modifiez vos filtres ou votre recherche.
                            </p>

                        </div>

                    )}


                    {/* Alertes */}

                    <div className="space-y-3">

                        {alertesFiltrees.map((alerte) => {

                            const couleur = couleursNiveau(alerte.niveau);

                            return (

                                <div
                                    key={alerte.id_alerte}
                                    className={`p-4
                                                rounded-xl
                                                border
                                                ${couleur.container}
                                                ${alerte.statut === "resolue" ? "opacity-70" : ""}`}
                                >

                                    <div
                                        className="flex
                                                   items-start
                                                   justify-between
                                                   gap-3"
                                    >

                                        <div className="flex items-start gap-3">

                                            {/* Icône du type */}

                                            <div
                                                className={`w-10
                                                            h-10
                                                            shrink-0
                                                            rounded-xl
                                                            flex
                                                            items-center
                                                            justify-center
                                                            ${couleur.icone}`}
                                            >
                                                {iconeType(alerte.type_alerte)}
                                            </div>

                                            <div>

                                                <div className="flex items-center gap-2">

                                                    <h4
                                                        className={`font-semibold
                                                                    ${couleur.titre}`}
                                                    >
                                                        {alerte.titre}
                                                    </h4>

                                                    {alerte.statut === "nouvelle" && (

                                                        <span
                                                            className="w-2
                                                                       h-2
                                                                       rounded-full
                                                                       bg-red-500"
                                                        />

                                                    )}

                                                </div>

                                                <p
                                                    className={`text-sm
                                                                mt-1
                                                                ${couleur.texte}`}
                                                >
                                                    {alerte.message}
                                                </p>

                                            </div>

                                        </div>


                                        <span
                                            className={`text-xs
                                                        font-semibold
                                                        px-2
                                                        py-1
                                                        rounded-full
                                                        whitespace-nowrap
                                                        ${couleur.badge}`}
                                        >
                                            {alerte.niveau}
                                        </span>

                                    </div>


                                    {/* Informations et actions */}

                                    <div
                                        className="flex
                                                   flex-col
                                                   sm:flex-row
                                                   sm:items-center
                                                   sm:justify-between
                                                   gap-3
                                                   mt-4
                                                   pt-3
                                                   border-t
                                                   border-white"
                                    >

                                        <div
                                            className="flex
                                                       flex-wrap
                                                       items-center
                                                       gap-x-4
                                                       gap-y-1
                                                       text-xs
                                                       text-gray-500"
                                        >

                                            <span>
                                                {alerte.parcelle} — {alerte.culture}
                                            </span>

                                            <span>
                                                {alerte.date_creation}
                                            </span>

                                            <span className="capitalize">
                                                Statut : {alerte.statut}
                                            </span>

                                        </div>


                                        <div className="flex items-center gap-2">

                                            {alerte.statut === "nouvelle" && (

                                                <button
                                                    onClick={() => changerStatut(alerte.id_alerte, "lue")}
                                                    className="px-3
                                                               py-2
                                                               rounded-lg
                                                               bg-white
                                                               border
                                                               border-gray-200
                                                               text-xs
                                                               font-semibold
                                                               text-gray-600
                                                               hover:border-gray-800
                                                               transition"
                                                >
                                                    Marquer comme lue
                                                </button>

                                            )}

                                            {alerte.statut !== "resolue" && (

                                                <button
                                                    onClick={() => changerStatut(alerte.id_alerte, "resolue")}
                                                    className="flex
                                                               items-center
                                                               gap-2
                                                               px-3
                                                               py-2
                                                               rounded-lg
                                                               bg-green-700
                                                               text-white
                                                               text-xs
                                                               font-semibold
                                                               hover:bg-green-800
                                                               transition"
                                                >

                                                    <FaCheck />

                                                    <span>
                                                        Résoudre
                                                    </span>

                                                </button>

                                            )}

                                            <button
                                                onClick={() => retirerAlerte(alerte.id_alerte)}
                                                title="Supprimer l'alerte"
                                                className="w-9
                                                           h-9
                                                           rounded-lg
                                                           bg-white
                                                           border
                                                           border-gray-200
                                                           text-gray-500
                                                           flex
                                                           items-center
                                                           justify-center
                                                           hover:text-red-600
                                                           hover:border-red-300
                                                           transition"
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                </div>

            </main>

        </div>

    );
}

export default Alertes;
