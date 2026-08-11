import { useState, useEffect } from "react";

import {
    FaPlus,
    FaTimes,
    FaSearch,
    FaSeedling,
    FaMapMarkerAlt,
    FaCalendarAlt,
} from "react-icons/fa";

import SidebarDashboard from "../components/layout/SidebarDashboard";

import {
    listerPlantations,
    creerPlantation,
    listerParcelles,
    listerCultures,
} from "../services/api";


// =====================================
// FILTRES DISPONIBLES
// =====================================

const filtresStatut = [
    { valeur: "tous", libelle: "Toutes" },
    { valeur: "en_cours", libelle: "En cours" },
    { valeur: "planifiee", libelle: "Planifiées" },
    { valeur: "recoltee", libelle: "Récoltées" },
];


// =====================================
// AFFICHAGE DU STATUT
// =====================================

function infosStatut(statut) {

    if (statut === "en_cours") {

        return {
            libelle: "En cours",
            badge: "bg-green-100 text-green-700",
            barre: "bg-green-600",
        };

    }

    if (statut === "planifiee") {

        return {
            libelle: "Planifiée",
            badge: "bg-blue-100 text-blue-700",
            barre: "bg-blue-500",
        };

    }

    return {
        libelle: "Récoltée",
        badge: "bg-gray-200 text-gray-700",
        barre: "bg-gray-400",
    };

}


// =====================================
// DATES ET AVANCEMENT DU CYCLE
// =====================================

function formaterDate(date) {

    if (date === "") {
        return "—";
    }

    const [annee, mois, jour] = date.split("-");

    return `${jour}/${mois}/${annee}`;

}


function progressionCycle(plantation) {

    if (plantation.statut === "recoltee") {
        return 100;
    }

    const semis = new Date(plantation.date_semis).getTime();
    const recolte = new Date(plantation.date_recolte_prevue).getTime();
    const aujourdhui = Date.now();

    if (aujourdhui <= semis) {
        return 0;
    }

    const pourcentage = ((aujourdhui - semis) / (recolte - semis)) * 100;

    return Math.min(Math.round(pourcentage), 100);

}


function joursRestants(plantation) {

    const recolte = new Date(plantation.date_recolte_prevue).getTime();
    const millisecondesParJour = 1000 * 60 * 60 * 24;

    return Math.ceil((recolte - Date.now()) / millisecondesParJour);

}


function Plantations() {

    const [plantations, setPlantations] = useState([]);
    const [parcellesDisponibles, setParcellesDisponibles] = useState([]);
    const [culturesDisponibles, setCulturesDisponibles] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [filtreStatut, setFiltreStatut] = useState("tous");
    const [recherche, setRecherche] = useState("");
    const [formulaireOuvert, setFormulaireOuvert] = useState(false);
    const [erreur, setErreur] = useState("");

    const [nouvellePlantation, setNouvellePlantation] = useState({
        culture: "",
        parcelle: "",
        superficie: "",
        saison: "",
        date_semis: "",
        date_recolte_prevue: "",
    });


    // =====================================
    // CHARGEMENT DES DONNÉES
    // =====================================
    //
    // Les parcelles et les cultures alimentent les listes déroulantes
    // du formulaire : elles proviennent des mêmes sources que les
    // pages "Mes parcelles" et "Mes cultures".

    useEffect(() => {

        async function charger() {

            try {

                const [listePlantations, listeParcelles, listeCultures] =
                    await Promise.all([
                        listerPlantations(),
                        listerParcelles(),
                        listerCultures(),
                    ]);

                setPlantations(listePlantations);
                setParcellesDisponibles(listeParcelles);
                setCulturesDisponibles(listeCultures);

                setNouvellePlantation((precedent) => ({
                    ...precedent,
                    culture: listeCultures.length > 0 ? listeCultures[0].nom : "",
                    parcelle: listeParcelles.length > 0 ? listeParcelles[0].nom : "",
                }));

            } catch {

                setErreur("Impossible de charger les plantations.");

            } finally {

                setChargement(false);

            }

        }

        charger();

    }, []);


    // =====================================
    // AJOUT D'UNE PLANTATION
    // =====================================

    function modifierChamp(champ, valeur) {

        setNouvellePlantation({ ...nouvellePlantation, [champ]: valeur });
        setErreur("");

    }

    async function ajouterPlantation() {

        if (
            nouvellePlantation.saison === "" ||
            nouvellePlantation.date_semis === "" ||
            nouvellePlantation.date_recolte_prevue === "" ||
            nouvellePlantation.superficie === ""
        ) {

            setErreur("Veuillez remplir tous les champs.");
            return;

        }

        if (
            nouvellePlantation.date_recolte_prevue <= nouvellePlantation.date_semis
        ) {

            setErreur("La date de récolte doit être postérieure à la date de semis.");
            return;

        }

        const culture = culturesDisponibles.find(
            (element) => element.nom === nouvellePlantation.culture
        );

        try {

            const plantation = await creerPlantation({
                culture: nouvellePlantation.culture,
                type_culture: culture === undefined ? "" : culture.type_culture,
                parcelle: nouvellePlantation.parcelle,
                superficie: Number(nouvellePlantation.superficie),
                saison: nouvellePlantation.saison,
                date_semis: nouvellePlantation.date_semis,
                date_recolte_prevue: nouvellePlantation.date_recolte_prevue,
                statut:
                    new Date(nouvellePlantation.date_semis).getTime() > Date.now()
                        ? "planifiee"
                        : "en_cours",
            });

            setPlantations([plantation, ...plantations]);
            setFormulaireOuvert(false);
            setErreur("");

            setNouvellePlantation({
                culture: culturesDisponibles[0].nom,
                parcelle: parcellesDisponibles[0].nom,
                superficie: "",
                saison: "",
                date_semis: "",
                date_recolte_prevue: "",
            });

        } catch {

            setErreur("L'enregistrement de la plantation a échoué.");

        }

    }


    // =====================================
    // STATISTIQUES
    // =====================================

    const nombreEnCours = plantations.filter(
        (plantation) => plantation.statut === "en_cours"
    ).length;

    const nombrePlanifiees = plantations.filter(
        (plantation) => plantation.statut === "planifiee"
    ).length;

    const nombreRecoltees = plantations.filter(
        (plantation) => plantation.statut === "recoltee"
    ).length;

    const superficieTotale = plantations
        .filter((plantation) => plantation.statut !== "recoltee")
        .reduce((total, plantation) => total + plantation.superficie, 0);


    // =====================================
    // APPLICATION DES FILTRES
    // =====================================

    const plantationsFiltrees = plantations.filter((plantation) => {

        const statutOk =
            filtreStatut === "tous" || plantation.statut === filtreStatut;

        const texte = recherche.trim().toLowerCase();

        const rechercheOk =
            texte === "" ||
            plantation.culture.toLowerCase().includes(texte) ||
            plantation.parcelle.toLowerCase().includes(texte) ||
            plantation.saison.toLowerCase().includes(texte);

        return statutOk && rechercheOk;

    });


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
                            Suivi des cultures
                        </p>

                        <h2
                            className="text-3xl
                                       font-bold
                                       text-gray-800"
                        >
                            Mes plantations
                        </h2>

                        <p className="text-gray-500 mt-1">

                            Suivez le cycle de vos cultures, du semis à la récolte.

                        </p>

                    </div>


                    <button
                        onClick={() => setFormulaireOuvert(!formulaireOuvert)}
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
                                   transition"
                    >

                        {formulaireOuvert ? <FaTimes /> : <FaPlus />}

                        <span>
                            {formulaireOuvert ? "Annuler" : "Nouvelle plantation"}
                        </span>

                    </button>

                </div>


                {/* =====================================
                    RÉSUMÉ
                ====================================== */}

                <div
                    className="grid
                               grid-cols-1
                               sm:grid-cols-2
                               lg:grid-cols-4
                               gap-5
                               mb-8"
                >

                    {/* En cours */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            En cours
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-green-700
                                       mt-2"
                        >
                            {nombreEnCours}
                        </h3>

                        <p className="text-sm text-green-600 mt-2">
                            Cultures en croissance
                        </p>

                    </div>


                    {/* Planifiées */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Planifiées
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-blue-600
                                       mt-2"
                        >
                            {nombrePlanifiees}
                        </h3>

                        <p className="text-sm text-blue-500 mt-2">
                            Semis à venir
                        </p>

                    </div>


                    {/* Récoltées */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Récoltées
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-gray-800
                                       mt-2"
                        >
                            {nombreRecoltees}
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Cycles terminés
                        </p>

                    </div>


                    {/* Superficie */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Superficie cultivée
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-gray-800
                                       mt-2"
                        >
                            {superficieTotale.toFixed(1)} ha
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Hors parcelles récoltées
                        </p>

                    </div>

                </div>


                {/* =====================================
                    FORMULAIRE D'AJOUT
                ====================================== */}

                {formulaireOuvert && (

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm
                                   mb-8"
                    >

                        <h3
                            className="text-xl
                                       font-bold
                                       text-gray-800"
                        >
                            Nouvelle plantation
                        </h3>

                        <p className="text-sm text-gray-500 mt-1 mb-6">
                            Associez une culture à une parcelle pour la saison.
                        </p>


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


                        <div
                            className="grid
                                       grid-cols-1
                                       md:grid-cols-2
                                       gap-5"
                        >

                            <div>

                                <label className={classeLabel}>
                                    Culture
                                </label>

                                <select
                                    value={nouvellePlantation.culture}
                                    onChange={(e) =>
                                        modifierChamp("culture", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    {culturesDisponibles.map((culture) => (

                                        <option
                                            key={culture.id_culture}
                                            value={culture.nom}
                                        >
                                            {culture.nom}
                                        </option>

                                    ))}

                                </select>

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Parcelle
                                </label>

                                <select
                                    value={nouvellePlantation.parcelle}
                                    onChange={(e) =>
                                        modifierChamp("parcelle", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    {parcellesDisponibles.map((parcelle) => (

                                        <option
                                            key={parcelle.id_parcelle}
                                            value={parcelle.nom}
                                        >
                                            {parcelle.nom}
                                        </option>

                                    ))}

                                </select>

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Superficie (ha)
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    step="0.1"
                                    value={nouvellePlantation.superficie}
                                    onChange={(e) =>
                                        modifierChamp("superficie", e.target.value)
                                    }
                                    placeholder="Ex : 2.5"
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Saison
                                </label>

                                <input
                                    type="text"
                                    value={nouvellePlantation.saison}
                                    onChange={(e) => modifierChamp("saison", e.target.value)}
                                    placeholder="Ex : Saison des pluies 2026"
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Date de semis
                                </label>

                                <input
                                    type="date"
                                    value={nouvellePlantation.date_semis}
                                    onChange={(e) =>
                                        modifierChamp("date_semis", e.target.value)
                                    }
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Date de récolte prévue
                                </label>

                                <input
                                    type="date"
                                    value={nouvellePlantation.date_recolte_prevue}
                                    onChange={(e) =>
                                        modifierChamp("date_recolte_prevue", e.target.value)
                                    }
                                    className={classeChamp}
                                />

                            </div>

                        </div>


                        <button
                            onClick={ajouterPlantation}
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

                            <FaPlus />

                            <span>
                                Enregistrer la plantation
                            </span>

                        </button>

                    </div>

                )}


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
                            placeholder="Rechercher une culture, une parcelle, une saison..."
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


                    <div className="flex flex-wrap gap-2">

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

                </div>


                {/* =====================================
                    LISTE DES PLANTATIONS
                ====================================== */}

                {chargement && (

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm
                                   py-12
                                   text-center
                                   text-gray-500"
                    >
                        Chargement des plantations...
                    </div>

                )}


                {!chargement && plantationsFiltrees.length === 0 && (

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm
                                   py-12
                                   text-center"
                    >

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
                            <FaSeedling />
                        </div>

                        <h4 className="font-semibold text-gray-700">
                            Aucune plantation à afficher
                        </h4>

                        <p className="text-sm text-gray-500 mt-1">
                            Modifiez vos filtres ou enregistrez une nouvelle plantation.
                        </p>

                    </div>

                )}


                <div
                    className="grid
                               grid-cols-1
                               lg:grid-cols-2
                               gap-5"
                >

                    {plantationsFiltrees.map((plantation) => {

                        const statut = infosStatut(plantation.statut);
                        const progression = progressionCycle(plantation);
                        const restants = joursRestants(plantation);

                        return (

                            <div
                                key={plantation.id_plantation}
                                className="bg-white
                                           rounded-2xl
                                           p-6
                                           border
                                           border-gray-100
                                           shadow-sm"
                            >

                                {/* En-tête de la carte */}

                                <div
                                    className="flex
                                               items-start
                                               justify-between
                                               gap-3"
                                >

                                    <div className="flex items-start gap-3">

                                        <div
                                            className="w-12
                                                       h-12
                                                       shrink-0
                                                       rounded-xl
                                                       bg-green-100
                                                       text-green-700
                                                       flex
                                                       items-center
                                                       justify-center
                                                       text-xl"
                                        >
                                            <FaSeedling />
                                        </div>

                                        <div>

                                            <h3 className="text-lg font-bold text-gray-800">
                                                {plantation.culture}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                {plantation.type_culture}
                                            </p>

                                        </div>

                                    </div>

                                    <span
                                        className={`text-xs
                                                    font-semibold
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    whitespace-nowrap
                                                    ${statut.badge}`}
                                    >
                                        {statut.libelle}
                                    </span>

                                </div>


                                {/* Parcelle et saison */}

                                <div
                                    className="flex
                                               flex-wrap
                                               items-center
                                               gap-x-5
                                               gap-y-2
                                               mt-4
                                               text-sm
                                               text-gray-600"
                                >

                                    <span className="flex items-center gap-2">

                                        <FaMapMarkerAlt className="text-gray-400" />

                                        {plantation.parcelle} — {plantation.superficie} ha

                                    </span>

                                    <span className="flex items-center gap-2">

                                        <FaCalendarAlt className="text-gray-400" />

                                        {plantation.saison}

                                    </span>

                                </div>


                                {/* Avancement du cycle */}

                                <div className="mt-5">

                                    <div
                                        className="flex
                                                   items-center
                                                   justify-between
                                                   text-sm
                                                   mb-2"
                                    >

                                        <span className="font-semibold text-gray-700">
                                            Avancement du cycle
                                        </span>

                                        <span className="text-gray-500">
                                            {progression} %
                                        </span>

                                    </div>

                                    <div
                                        className="w-full
                                                   h-2
                                                   rounded-full
                                                   bg-gray-100
                                                   overflow-hidden"
                                    >

                                        <div
                                            className={`h-2 rounded-full ${statut.barre}`}
                                            style={{ width: `${progression}%` }}
                                        />

                                    </div>

                                    {plantation.statut !== "recoltee" && (

                                        <p className="text-xs text-gray-500 mt-2">

                                            {restants > 0
                                                ? `Récolte prévue dans ${restants} jour(s)`
                                                : `Récolte en retard de ${Math.abs(restants)} jour(s)`}

                                        </p>

                                    )}

                                </div>


                                {/* Dates */}

                                <div
                                    className="grid
                                               grid-cols-3
                                               gap-3
                                               mt-5
                                               pt-4
                                               border-t
                                               border-gray-100
                                               text-center"
                                >

                                    <div>

                                        <p className="text-xs text-gray-500">
                                            Semis
                                        </p>

                                        <p className="text-sm font-semibold text-gray-800 mt-1">
                                            {formaterDate(plantation.date_semis)}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-xs text-gray-500">
                                            Récolte prévue
                                        </p>

                                        <p className="text-sm font-semibold text-gray-800 mt-1">
                                            {formaterDate(plantation.date_recolte_prevue)}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-xs text-gray-500">
                                            Récolte réelle
                                        </p>

                                        <p className="text-sm font-semibold text-gray-800 mt-1">
                                            {formaterDate(plantation.date_recolte_reelle)}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        );

                    })}

                </div>

            </main>

        </div>

    );
}

export default Plantations;
