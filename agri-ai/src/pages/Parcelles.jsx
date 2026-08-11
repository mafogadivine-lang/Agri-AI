import { useState, useEffect } from "react";

import {
    FaPlus,
    FaTimes,
    FaSearch,
    FaTrash,
    FaMapMarkedAlt,
    FaMapMarkerAlt,
    FaSeedling,
} from "react-icons/fa";

import SidebarDashboard from "../components/layout/SidebarDashboard";

import {
    listerParcelles,
    creerParcelle,
    supprimerParcelle as supprimerParcelleApi,
} from "../services/api";


// =====================================
// TYPES DE SOL
// =====================================

const typesSol = [
    { valeur: "argileux", libelle: "Argileux", couleur: "bg-orange-100 text-orange-700" },
    { valeur: "sableux", libelle: "Sableux", couleur: "bg-yellow-100 text-yellow-700" },
    { valeur: "limoneux", libelle: "Limoneux", couleur: "bg-lime-100 text-lime-700" },
    { valeur: "humifere", libelle: "Humifère", couleur: "bg-green-100 text-green-700" },
    { valeur: "lateritique", libelle: "Latéritique", couleur: "bg-red-100 text-red-700" },
];


function infosSol(valeur) {

    const sol = typesSol.find((element) => element.valeur === valeur);

    if (sol === undefined) {
        return { libelle: valeur, couleur: "bg-gray-100 text-gray-700" };
    }

    return sol;

}


function Parcelles() {

    const [parcelles, setParcelles] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [recherche, setRecherche] = useState("");
    const [filtreSol, setFiltreSol] = useState("tous");
    const [formulaireOuvert, setFormulaireOuvert] = useState(false);
    const [erreur, setErreur] = useState("");

    const [nouvelleParcelle, setNouvelleParcelle] = useState({
        nom: "",
        superficie: "",
        type_sol: "argileux",
        localisation: "",
    });


    // =====================================
    // CHARGEMENT DES DONNÉES
    // =====================================

    useEffect(() => {

        async function charger() {

            try {

                const donnees = await listerParcelles();
                setParcelles(donnees);

            } catch {

                setErreur("Impossible de charger les parcelles.");

            } finally {

                setChargement(false);

            }

        }

        charger();

    }, []);


    // =====================================
    // AJOUT ET SUPPRESSION
    // =====================================

    function modifierChamp(champ, valeur) {

        setNouvelleParcelle({ ...nouvelleParcelle, [champ]: valeur });
        setErreur("");

    }

    async function ajouterParcelle() {

        if (
            nouvelleParcelle.nom === "" ||
            nouvelleParcelle.superficie === "" ||
            nouvelleParcelle.localisation === ""
        ) {

            setErreur("Veuillez remplir tous les champs.");
            return;

        }

        if (Number(nouvelleParcelle.superficie) <= 0) {

            setErreur("La superficie doit être supérieure à 0.");
            return;

        }

        try {

            const parcelle = await creerParcelle({
                nom: nouvelleParcelle.nom,
                superficie: Number(nouvelleParcelle.superficie),
                type_sol: nouvelleParcelle.type_sol,
                localisation: nouvelleParcelle.localisation,
            });

            setParcelles([parcelle, ...parcelles]);
            setFormulaireOuvert(false);
            setErreur("");

            setNouvelleParcelle({
                nom: "",
                superficie: "",
                type_sol: "argileux",
                localisation: "",
            });

        } catch {

            setErreur("L'enregistrement de la parcelle a échoué.");

        }

    }

    async function retirerParcelle(id) {

        try {

            await supprimerParcelleApi(id);

            setParcelles(
                parcelles.filter((parcelle) => parcelle.id_parcelle !== id)
            );

        } catch {

            setErreur("La suppression de la parcelle a échoué.");

        }

    }


    // =====================================
    // STATISTIQUES
    // =====================================

    const superficieTotale = parcelles.reduce(
        (total, parcelle) => total + parcelle.superficie,
        0
    );

    const nombreCultivees = parcelles.filter(
        (parcelle) => parcelle.cultures_en_cours.length > 0
    ).length;

    const nombreLibres = parcelles.length - nombreCultivees;


    // =====================================
    // APPLICATION DES FILTRES
    // =====================================

    const parcellesFiltrees = parcelles.filter((parcelle) => {

        const solOk = filtreSol === "tous" || parcelle.type_sol === filtreSol;

        const texte = recherche.trim().toLowerCase();

        const rechercheOk =
            texte === "" ||
            parcelle.nom.toLowerCase().includes(texte) ||
            parcelle.localisation.toLowerCase().includes(texte);

        return solOk && rechercheOk;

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
                            Mon exploitation
                        </p>

                        <h2
                            className="text-3xl
                                       font-bold
                                       text-gray-800"
                        >
                            Mes parcelles
                        </h2>

                        <p className="text-gray-500 mt-1">

                            Gérez les terrains sur lesquels vous cultivez.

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
                            {formulaireOuvert ? "Annuler" : "Nouvelle parcelle"}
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

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Parcelles
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-gray-800
                                       mt-2"
                        >
                            {parcelles.length}
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Terrains enregistrés
                        </p>

                    </div>


                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Superficie totale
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
                            Surface exploitable
                        </p>

                    </div>


                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Cultivées
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-green-700
                                       mt-2"
                        >
                            {nombreCultivees}
                        </h3>

                        <p className="text-sm text-green-600 mt-2">
                            Plantation en cours
                        </p>

                    </div>


                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Disponibles
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-blue-600
                                       mt-2"
                        >
                            {nombreLibres}
                        </h3>

                        <p className="text-sm text-blue-500 mt-2">
                            Prêtes à être semées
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
                            Nouvelle parcelle
                        </h3>

                        <p className="text-sm text-gray-500 mt-1 mb-6">
                            Décrivez le terrain à ajouter à votre exploitation.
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
                                    Nom de la parcelle
                                </label>

                                <input
                                    type="text"
                                    value={nouvelleParcelle.nom}
                                    onChange={(e) => modifierChamp("nom", e.target.value)}
                                    placeholder="Ex : Parcelle F"
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Superficie (ha)
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    step="0.1"
                                    value={nouvelleParcelle.superficie}
                                    onChange={(e) =>
                                        modifierChamp("superficie", e.target.value)
                                    }
                                    placeholder="Ex : 2.5"
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Type de sol
                                </label>

                                <select
                                    value={nouvelleParcelle.type_sol}
                                    onChange={(e) =>
                                        modifierChamp("type_sol", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    {typesSol.map((sol) => (

                                        <option key={sol.valeur} value={sol.valeur}>
                                            {sol.libelle}
                                        </option>

                                    ))}

                                </select>

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Localisation
                                </label>

                                <input
                                    type="text"
                                    value={nouvelleParcelle.localisation}
                                    onChange={(e) =>
                                        modifierChamp("localisation", e.target.value)
                                    }
                                    placeholder="Ex : Nkolbisson, Yaoundé"
                                    className={classeChamp}
                                />

                            </div>

                        </div>


                        <button
                            onClick={ajouterParcelle}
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
                                Enregistrer la parcelle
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
                            placeholder="Rechercher une parcelle, une localisation..."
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

                        <button
                            onClick={() => setFiltreSol("tous")}
                            className={`px-4
                                        py-2
                                        rounded-xl
                                        text-sm
                                        font-semibold
                                        border
                                        transition
                                        ${filtreSol === "tous"
                                    ? "bg-green-700 text-white border-green-700"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-green-600"
                                }`}
                        >
                            Tous les sols
                        </button>

                        {typesSol.map((sol) => (

                            <button
                                key={sol.valeur}
                                onClick={() => setFiltreSol(sol.valeur)}
                                className={`px-4
                                            py-2
                                            rounded-xl
                                            text-sm
                                            font-semibold
                                            border
                                            transition
                                            ${filtreSol === sol.valeur
                                        ? "bg-green-700 text-white border-green-700"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-green-600"
                                    }`}
                            >
                                {sol.libelle}
                            </button>

                        ))}

                    </div>

                </div>


                {/* =====================================
                    LISTE DES PARCELLES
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
                        Chargement des parcelles...
                    </div>

                )}


                {!chargement && parcellesFiltrees.length === 0 && (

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
                            <FaMapMarkedAlt />
                        </div>

                        <h4 className="font-semibold text-gray-700">
                            Aucune parcelle à afficher
                        </h4>

                        <p className="text-sm text-gray-500 mt-1">
                            Modifiez vos filtres ou enregistrez une nouvelle parcelle.
                        </p>

                    </div>

                )}


                <div
                    className="grid
                               grid-cols-1
                               md:grid-cols-2
                               xl:grid-cols-3
                               gap-5"
                >

                    {parcellesFiltrees.map((parcelle) => {

                        const sol = infosSol(parcelle.type_sol);

                        return (

                            <div
                                key={parcelle.id_parcelle}
                                className="bg-white
                                           rounded-2xl
                                           p-6
                                           border
                                           border-gray-100
                                           shadow-sm"
                            >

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
                                            <FaMapMarkedAlt />
                                        </div>

                                        <div>

                                            <h3 className="text-lg font-bold text-gray-800">
                                                {parcelle.nom}
                                            </h3>

                                            <p
                                                className="flex
                                                           items-center
                                                           gap-2
                                                           text-sm
                                                           text-gray-500
                                                           mt-1"
                                            >

                                                <FaMapMarkerAlt className="text-gray-400" />

                                                {parcelle.localisation}

                                            </p>

                                        </div>

                                    </div>

                                    <button
                                        onClick={() => retirerParcelle(parcelle.id_parcelle)}
                                        title="Supprimer la parcelle"
                                        className="w-9
                                                   h-9
                                                   shrink-0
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


                                {/* Caractéristiques */}

                                <div
                                    className="flex
                                               items-center
                                               justify-between
                                               gap-3
                                               mt-5
                                               p-4
                                               rounded-xl
                                               bg-gray-50"
                                >

                                    <div>

                                        <p className="text-xs text-gray-500">
                                            Superficie
                                        </p>

                                        <p className="font-bold text-gray-800 mt-1">
                                            {parcelle.superficie} ha
                                        </p>

                                    </div>

                                    <div className="text-right">

                                        <p className="text-xs text-gray-500">
                                            Type de sol
                                        </p>

                                        <span
                                            className={`inline-block
                                                        text-xs
                                                        font-semibold
                                                        px-3
                                                        py-1
                                                        rounded-full
                                                        mt-1
                                                        ${sol.couleur}`}
                                        >
                                            {sol.libelle}
                                        </span>

                                    </div>

                                </div>


                                {/* Cultures en cours */}

                                <div
                                    className="mt-4
                                               pt-4
                                               border-t
                                               border-gray-100"
                                >

                                    <p className="text-xs text-gray-500 mb-2">
                                        Cultures en cours
                                    </p>

                                    {parcelle.cultures_en_cours.length === 0 ? (

                                        <p className="text-sm text-gray-400 italic">
                                            Parcelle disponible
                                        </p>

                                    ) : (

                                        <div className="flex flex-wrap gap-2">

                                            {parcelle.cultures_en_cours.map((culture) => (

                                                <span
                                                    key={culture}
                                                    className="flex
                                                               items-center
                                                               gap-2
                                                               text-xs
                                                               font-semibold
                                                               px-3
                                                               py-1
                                                               rounded-full
                                                               bg-green-100
                                                               text-green-700"
                                                >

                                                    <FaSeedling />

                                                    {culture}

                                                </span>

                                            ))}

                                        </div>

                                    )}

                                </div>

                            </div>

                        );

                    })}

                </div>

            </main>

        </div>

    );
}

export default Parcelles;
