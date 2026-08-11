import { useState, useEffect } from "react";

import {
    FaPlus,
    FaTimes,
    FaSearch,
    FaTrash,
    FaLeaf,
    FaTint,
    FaClock,
} from "react-icons/fa";

import SidebarDashboard from "../components/layout/SidebarDashboard";

import {
    listerCultures,
    creerCulture,
    supprimerCulture as supprimerCultureApi,
} from "../services/api";


// =====================================
// TYPES DE CULTURE
// =====================================

const typesCulture = [
    { valeur: "cereale", libelle: "Céréale", couleur: "bg-yellow-100 text-yellow-700" },
    { valeur: "tubercule", libelle: "Tubercule", couleur: "bg-orange-100 text-orange-700" },
    { valeur: "maraichage", libelle: "Maraîchage", couleur: "bg-lime-100 text-lime-700" },
    { valeur: "legumineuse", libelle: "Légumineuse", couleur: "bg-green-100 text-green-700" },
    { valeur: "rente", libelle: "Culture de rente", couleur: "bg-amber-100 text-amber-800" },
    { valeur: "fruitiere", libelle: "Fruitière", couleur: "bg-emerald-100 text-emerald-700" },
];


const besoinsEau = [
    { valeur: "faible", libelle: "Faible", couleur: "text-gray-500" },
    { valeur: "moyen", libelle: "Moyen", couleur: "text-blue-500" },
    { valeur: "eleve", libelle: "Élevé", couleur: "text-blue-700" },
];


function infosType(valeur) {

    const type = typesCulture.find((element) => element.valeur === valeur);

    if (type === undefined) {
        return { libelle: valeur, couleur: "bg-gray-100 text-gray-700" };
    }

    return type;

}


function infosEau(valeur) {

    const besoin = besoinsEau.find((element) => element.valeur === valeur);

    if (besoin === undefined) {
        return { libelle: valeur, couleur: "text-gray-500" };
    }

    return besoin;

}


function Cultures() {

    const [cultures, setCultures] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [recherche, setRecherche] = useState("");
    const [filtreType, setFiltreType] = useState("tous");
    const [formulaireOuvert, setFormulaireOuvert] = useState(false);
    const [erreur, setErreur] = useState("");

    const [nouvelleCulture, setNouvelleCulture] = useState({
        nom: "",
        type_culture: "cereale",
        duree_cycle: "",
        besoin_eau: "moyen",
    });


    // =====================================
    // CHARGEMENT DES DONNÉES
    // =====================================

    useEffect(() => {

        async function charger() {

            try {

                const donnees = await listerCultures();
                setCultures(donnees);

            } catch {

                setErreur("Impossible de charger les cultures.");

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

        setNouvelleCulture({ ...nouvelleCulture, [champ]: valeur });
        setErreur("");

    }

    async function ajouterCulture() {

        if (nouvelleCulture.nom === "" || nouvelleCulture.duree_cycle === "") {

            setErreur("Veuillez remplir tous les champs.");
            return;

        }

        const nomExistant = cultures.some(
            (culture) =>
                culture.nom.toLowerCase() === nouvelleCulture.nom.trim().toLowerCase()
        );

        if (nomExistant) {

            setErreur("Cette culture existe déjà dans votre référentiel.");
            return;

        }

        if (Number(nouvelleCulture.duree_cycle) <= 0) {

            setErreur("La durée du cycle doit être supérieure à 0.");
            return;

        }

        try {

            const culture = await creerCulture({
                nom: nouvelleCulture.nom.trim(),
                type_culture: nouvelleCulture.type_culture,
                duree_cycle: Number(nouvelleCulture.duree_cycle),
                besoin_eau: nouvelleCulture.besoin_eau,
            });

            setCultures([culture, ...cultures]);
            setFormulaireOuvert(false);
            setErreur("");

            setNouvelleCulture({
                nom: "",
                type_culture: "cereale",
                duree_cycle: "",
                besoin_eau: "moyen",
            });

        } catch {

            setErreur("L'enregistrement de la culture a échoué.");

        }

    }

    async function retirerCulture(id) {

        try {

            await supprimerCultureApi(id);

            setCultures(cultures.filter((culture) => culture.id_culture !== id));

        } catch {

            setErreur("La suppression de la culture a échoué.");

        }

    }


    // =====================================
    // STATISTIQUES
    // =====================================

    const nombreTypes = new Set(
        cultures.map((culture) => culture.type_culture)
    ).size;

    const nombreCultivees = cultures.filter(
        (culture) => culture.plantations_en_cours > 0
    ).length;

    const cycleMoyen =
        cultures.length === 0
            ? 0
            : Math.round(
                cultures.reduce((total, culture) => total + culture.duree_cycle, 0) /
                cultures.length
            );


    // =====================================
    // APPLICATION DES FILTRES
    // =====================================

    const culturesFiltrees = cultures.filter((culture) => {

        const typeOk =
            filtreType === "tous" || culture.type_culture === filtreType;

        const texte = recherche.trim().toLowerCase();

        const rechercheOk =
            texte === "" || culture.nom.toLowerCase().includes(texte);

        return typeOk && rechercheOk;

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
                            Référentiel
                        </p>

                        <h2
                            className="text-3xl
                                       font-bold
                                       text-gray-800"
                        >
                            Mes cultures
                        </h2>

                        <p className="text-gray-500 mt-1">

                            Les espèces que vous cultivez et leurs caractéristiques.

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
                            {formulaireOuvert ? "Annuler" : "Nouvelle culture"}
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
                            Cultures
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-gray-800
                                       mt-2"
                        >
                            {cultures.length}
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Espèces référencées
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
                            Actuellement plantées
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
                            Présentes sur vos parcelles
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
                            Familles
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-gray-800
                                       mt-2"
                        >
                            {nombreTypes}
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Types de culture différents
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
                            Cycle moyen
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-gray-800
                                       mt-2"
                        >
                            {cycleMoyen} j
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Du semis à la récolte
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
                            Nouvelle culture
                        </h3>

                        <p className="text-sm text-gray-500 mt-1 mb-6">
                            Ajoutez une espèce à votre référentiel.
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
                                    Nom de la culture
                                </label>

                                <input
                                    type="text"
                                    value={nouvelleCulture.nom}
                                    onChange={(e) => modifierChamp("nom", e.target.value)}
                                    placeholder="Ex : Igname"
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Type de culture
                                </label>

                                <select
                                    value={nouvelleCulture.type_culture}
                                    onChange={(e) =>
                                        modifierChamp("type_culture", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    {typesCulture.map((type) => (

                                        <option key={type.valeur} value={type.valeur}>
                                            {type.libelle}
                                        </option>

                                    ))}

                                </select>

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Durée du cycle (jours)
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    value={nouvelleCulture.duree_cycle}
                                    onChange={(e) =>
                                        modifierChamp("duree_cycle", e.target.value)
                                    }
                                    placeholder="Ex : 120"
                                    className={classeChamp}
                                />

                            </div>

                            <div>

                                <label className={classeLabel}>
                                    Besoin en eau
                                </label>

                                <select
                                    value={nouvelleCulture.besoin_eau}
                                    onChange={(e) =>
                                        modifierChamp("besoin_eau", e.target.value)
                                    }
                                    className={classeChamp}
                                >

                                    {besoinsEau.map((besoin) => (

                                        <option key={besoin.valeur} value={besoin.valeur}>
                                            {besoin.libelle}
                                        </option>

                                    ))}

                                </select>

                            </div>

                        </div>


                        <button
                            onClick={ajouterCulture}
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
                                Enregistrer la culture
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
                            placeholder="Rechercher une culture..."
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
                            onClick={() => setFiltreType("tous")}
                            className={`px-4
                                        py-2
                                        rounded-xl
                                        text-sm
                                        font-semibold
                                        border
                                        transition
                                        ${filtreType === "tous"
                                    ? "bg-green-700 text-white border-green-700"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-green-600"
                                }`}
                        >
                            Toutes
                        </button>

                        {typesCulture.map((type) => (

                            <button
                                key={type.valeur}
                                onClick={() => setFiltreType(type.valeur)}
                                className={`px-4
                                            py-2
                                            rounded-xl
                                            text-sm
                                            font-semibold
                                            border
                                            transition
                                            ${filtreType === type.valeur
                                        ? "bg-green-700 text-white border-green-700"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-green-600"
                                    }`}
                            >
                                {type.libelle}
                            </button>

                        ))}

                    </div>

                </div>


                {/* =====================================
                    LISTE DES CULTURES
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
                        Chargement des cultures...
                    </div>

                )}


                {!chargement && culturesFiltrees.length === 0 && (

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
                            <FaLeaf />
                        </div>

                        <h4 className="font-semibold text-gray-700">
                            Aucune culture à afficher
                        </h4>

                        <p className="text-sm text-gray-500 mt-1">
                            Modifiez vos filtres ou ajoutez une nouvelle culture.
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

                    {culturesFiltrees.map((culture) => {

                        const type = infosType(culture.type_culture);
                        const eau = infosEau(culture.besoin_eau);

                        return (

                            <div
                                key={culture.id_culture}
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
                                            <FaLeaf />
                                        </div>

                                        <div>

                                            <h3 className="text-lg font-bold text-gray-800">
                                                {culture.nom}
                                            </h3>

                                            <span
                                                className={`inline-block
                                                            text-xs
                                                            font-semibold
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            mt-2
                                                            ${type.couleur}`}
                                            >
                                                {type.libelle}
                                            </span>

                                        </div>

                                    </div>

                                    <button
                                        onClick={() => retirerCulture(culture.id_culture)}
                                        title="Supprimer la culture"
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

                                        <p
                                            className="flex
                                                       items-center
                                                       gap-2
                                                       text-xs
                                                       text-gray-500"
                                        >

                                            <FaClock />

                                            Cycle

                                        </p>

                                        <p className="font-bold text-gray-800 mt-1">
                                            {culture.duree_cycle} jours
                                        </p>

                                    </div>

                                    <div className="text-right">

                                        <p
                                            className="flex
                                                       items-center
                                                       justify-end
                                                       gap-2
                                                       text-xs
                                                       text-gray-500"
                                        >

                                            <FaTint />

                                            Besoin en eau

                                        </p>

                                        <p className={`font-bold mt-1 ${eau.couleur}`}>
                                            {eau.libelle}
                                        </p>

                                    </div>

                                </div>


                                {/* Plantations en cours */}

                                <div
                                    className="mt-4
                                               pt-4
                                               border-t
                                               border-gray-100"
                                >

                                    {culture.plantations_en_cours === 0 ? (

                                        <p className="text-sm text-gray-400 italic">
                                            Aucune plantation en cours
                                        </p>

                                    ) : (

                                        <p className="text-sm text-green-700 font-semibold">

                                            {culture.plantations_en_cours} plantation(s) en cours

                                        </p>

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

export default Cultures;
