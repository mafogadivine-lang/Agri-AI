import {
    FaHome,
    FaLeaf,
    FaCamera,
    FaHistory,
    FaBell,
    FaCog,
    FaSignOutAlt,
} from "react-icons/fa";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";


// =====================================
// DONNÉES DU RENDEMENT PAR PARCELLE
// =====================================

const rendementParcelle = [
    {
        parcelle: "Parcelle A",
        rendement: 2.8,
    },
    {
        parcelle: "Parcelle B",
        rendement: 1.9,
    },
    {
        parcelle: "Parcelle C",
        rendement: 3.4,
    },
    {
        parcelle: "Parcelle D",
        rendement: 2.1,
    },
    {
        parcelle: "Parcelle E",
        rendement: 2.3,
    },
];
const alertesActives = [
    {
        id: 1,
        niveau: "critique",
        titre: "Maladie détectée",
        description: "Une maladie a été détectée sur la Parcelle C.",
        parcelle: "Parcelle C",
        date: "Aujourd'hui",
    },
    {
        id: 2,
        niveau: "avertissement",
        titre: "Manque d'arrosage",
        description: "Le niveau d'humidité du sol est inférieur au seuil recommandé.",
        parcelle: "Parcelle A",
        date: "Aujourd'hui",
    },
    {
        id: 3,
        niveau: "avertissement",
        titre: "Période de semis dépassée",
        description: "La période recommandée pour le semis est dépassée.",
        parcelle: "Parcelle D",
        date: "Hier",
    },
    {
        id: 4,
        niveau: "information",
        titre: "Intervention enregistrée",
        description: "Une opération d'engrais a été enregistrée.",
        parcelle: "Parcelle B",
        date: "Hier",
    },
];
//COMPARAISON DES SAISONS
// =====================================

const comparaisonSaisons = [
    {
        parcelle: "Parcelle A",
        culture: "Maïs",
        saisonActuelle: 2.8,
        saisonPrecedente: 2.3,
    },
    {
        parcelle: "Parcelle B",
        culture: "Maïs",
        saisonActuelle: 1.9,
        saisonPrecedente: 2.1,
    },
    {
        parcelle: "Parcelle C",
        culture: "cacao",
        saisonActuelle: 3.4,
        saisonPrecedente: 2.7,
    },
    {
        parcelle: "Parcelle D",
        culture: "cacao",
        saisonActuelle: 2.1,
        saisonPrecedente: 1.8,
    },
    {
        parcelle: "Parcelle E",
        culture: "Maïs",
        saisonActuelle: 2.3,
        saisonPrecedente: 2.0,
    },
];

// =RÉPARTITION DES CULTURES

const repartitionCultures = [
    {
        nom: "Maïs",
        valeur: 60,
    },
    {
        nom: "Cacao",
        valeur: 40,
    },

];

// DERNIÈRES INTERVENTIONS

const dernieresInterventions = [
    {
        id: 1,
        type: "Arrosage",
        parcelle: "Parcelle A",
        date: "Aujourd'hui",
        description: "Arrosage effectué",
    },
    {
        id: 2,
        type: "Engrais",
        parcelle: "Parcelle C",
        date: "Hier",
        description: "Application d'engrais",
    },
    {
        id: 3,
        type: "Traitement",
        parcelle: "Parcelle B",
        date: "Hier",
        description: "Traitement préventif",
    },
    {
        id: 4,
        type: "Arrosage",
        parcelle: "Parcelle D",
        date: "02/08/2026",
        description: "Arrosage effectué",
    },
    {
        id: 5,
        type: "Engrais",
        parcelle: "Parcelle E",
        date: "01/08/2026",
        description: "Apport d'engrais",
    },
];



function Dashboard() {

    return (

        <div className="min-h-screen bg-gray-50 flex">


            {/* =====================================
                BARRE LATÉRALE
            ====================================== */}

            <aside
                className="w-64
                           bg-green-900
                           text-white
                           hidden
                           md:flex
                           flex-col"
            >

                {/* Logo */}

                <div
                    className="p-6
                               border-b
                               border-green-800"
                >

                    <div className="flex items-center gap-3">

                        <div
                            className="w-10
                                       h-10
                                       rounded-xl
                                       bg-green-700
                                       flex
                                       items-center
                                       justify-center"
                        >

                            <FaLeaf className="text-xl" />

                        </div>

                        <div>

                            <h1 className="text-xl font-bold">
                                Agri-AI
                            </h1>

                            <p className="text-xs text-green-300">
                                Agriculture intelligente
                            </p>

                        </div>

                    </div>

                </div>


                {/* =====================================
                    MENU
                ====================================== */}

                <nav className="flex-1 p-4">

                    <p
                        className="text-xs
                                   uppercase
                                   text-green-400
                                   font-semibold
                                   mb-4"
                    >
                        Menu principal
                    </p>


                    {/* Tableau de bord */}

                    <button
                        className="w-full
                                   flex
                                   items-center
                                   gap-3
                                   px-4
                                   py-3
                                   rounded-xl
                                   bg-green-700
                                   text-white
                                   mb-2"
                    >

                        <FaHome />

                        <span>
                            Tableau de bord
                        </span>

                    </button>


                    {/* Analyse d'image */}

                    <button
                        className="w-full
                                   flex
                                   items-center
                                   gap-3
                                   px-4
                                   py-3
                                   rounded-xl
                                   text-green-100
                                   hover:bg-green-800
                                   mb-2
                                   transition"
                    >

                        <FaCamera />

                        <span>
                            Analyse d'image
                        </span>

                    </button>


                    {/* Mes cultures */}

                    <button
                        className="w-full
                                   flex
                                   items-center
                                   gap-3
                                   px-4
                                   py-3
                                   rounded-xl
                                   text-green-100
                                   hover:bg-green-800
                                   mb-2
                                   transition"
                    >

                        <FaLeaf />

                        <span>
                            Mes cultures
                        </span>

                    </button>


                    {/* Historique */}

                    <button
                        className="w-full
                                   flex
                                   items-center
                                   gap-3
                                   px-4
                                   py-3
                                   rounded-xl
                                   text-green-100
                                   hover:bg-green-800
                                   mb-2
                                   transition"
                    >

                        <FaHistory />

                        <span>
                            Historique
                        </span>

                    </button>


                    {/* Alertes */}

                    <button
                        className="w-full
                                   flex
                                   items-center
                                   gap-3
                                   px-4
                                   py-3
                                   rounded-xl
                                   text-green-100
                                   hover:bg-green-800
                                   mb-2
                                   transition"
                    >

                        <FaBell />

                        <span>
                            Alertes
                        </span>

                    </button>


                    {/* Paramètres */}

                    <button
                        className="w-full
                                   flex
                                   items-center
                                   gap-3
                                   px-4
                                   py-3
                                   rounded-xl
                                   text-green-100
                                   hover:bg-green-800
                                   transition"
                    >

                        <FaCog />

                        <span>
                            Paramètres
                        </span>

                    </button>

                </nav>


                {/* =====================================
                    DÉCONNEXION
                ====================================== */}

                <div
                    className="p-4
                               border-t
                               border-green-800"
                >

                    <button
                        className="w-full
                                   flex
                                   items-center
                                   gap-3
                                   px-4
                                   py-3
                                   rounded-xl
                                   text-green-200
                                   hover:bg-green-800
                                   transition"
                    >

                        <FaSignOutAlt />

                        <span>
                            Déconnexion
                        </span>

                    </button>

                </div>

            </aside>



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
                            Tableau de bord
                        </p>

                        <h2
                            className="text-3xl
                                       font-bold
                                       text-gray-800"
                        >

                            Bonjour, Agriculteur

                        </h2>

                        <p className="text-gray-500 mt-1">

                            Voici un aperçu de vos activités agricoles.

                        </p>

                    </div>


                    {/* Notification */}

                    <button
                        className="relative
                                   w-11
                                   h-11
                                   rounded-xl
                                   bg-white
                                   border
                                   border-gray-200
                                   flex
                                   items-center
                                   justify-center
                                   text-gray-600
                                   hover:text-green-700
                                   shadow-sm"
                    >

                        <FaBell />

                        <span
                            className="absolute
                                       -top-1
                                       -right-1
                                       w-5
                                       h-5
                                       rounded-full
                                       bg-red-500
                                       text-white
                                       text-xs
                                       flex
                                       items-center
                                       justify-center"
                        >

                            3

                        </span>

                    </button>

                </div>



                {/* =====================================
                    RÉSUMÉ GLOBAL
                ====================================== */}

                <div
                    className="grid
                               grid-cols-1
                               sm:grid-cols-2
                               lg:grid-cols-2
                               gap-5
                               mb-8"
                >


                    {/* Nombre de parcelles */}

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

                            8

                        </h3>

                        <p className="text-sm text-green-600 mt-2">

                            Parcelles suivies

                        </p>

                    </div>


                    {/* Alertes actives */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Alertes actives
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-red-600
                                       mt-2"
                        >

                            4

                        </h3>

                        <p className="text-sm text-red-500 mt-2">

                            Nécessitent votre attention

                        </p>

                    </div>


                    {/* Rendement total */}

                    <div
                        className="bg-white
                                   rounded-2xl
                                   p-6
                                   border
                                   border-gray-100
                                   shadow-sm"
                    >

                        <p className="text-gray-500 text-sm">
                            Rendement total
                        </p>

                        <h3
                            className="text-3xl
                                       font-bold
                                       text-green-700
                                       mt-2"
                        >

                            12,5 t

                        </h3>

                        <p className="text-sm text-green-600 mt-2">

                            Saison actuelle

                        </p>

                    </div>

                </div>



                {/* =====================================
                    RENDEMENT PAR PARCELLE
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

                    <div
                        className="flex
                                   flex-col
                                   md:flex-row
                                   md:items-center
                                   md:justify-between
                                   gap-2
                                   mb-6"
                    >

                        <div>

                            <h3
                                className="text-xl
                                           font-bold
                                           text-gray-800"
                            >

                                Rendement par parcelle

                            </h3>

                            <p
                                className="text-gray-500
                                           text-sm
                                           mt-1"
                            >

                                Comparaison du rendement
                                des différentes parcelles

                            </p>

                        </div>


                        <span className="text-sm text-gray-500">

                            Saison actuelle

                        </span>

                    </div>


                    {/* Graphique */}

                    <div className="w-full h-80">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <BarChart
                                data={rendementParcelle}
                                margin={{
                                    top: 10,
                                    right: 20,
                                    left: 0,
                                    bottom: 10,
                                }}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                />

                                <XAxis
                                    dataKey="parcelle"
                                />

                                <YAxis
                                    label={{
                                        value: "Rendement (t)",
                                        angle: -90,
                                        position: "insideLeft",
                                    }}
                                />

                                <Tooltip
                                    formatter={(value) => [
                                        `${value} tonnes`,
                                        "Rendement",
                                    ]}
                                />

                                <Bar
                                    dataKey="rendement"
                                    name="Rendement"
                                    fill="#16a34a"
                                    radius={[
                                        8,
                                        8,
                                        0,
                                        0,
                                    ]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>
                {/* =====================================
    COMPARAISON DES SAISONS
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

                    <div
                        className="flex
                   flex-col
                   md:flex-row
                   md:items-center
                   md:justify-between
                   gap-2
                   mb-6"
                    >

                        <div>

                            <h3
                                className="text-xl
                           font-bold
                           text-gray-800"
                            >
                                Saison actuelle vs saison précédente
                            </h3>

                            <p
                                className="text-gray-500
                           text-sm
                           mt-1"
                            >
                                Comparaison du rendement par parcelle
                            </p>

                        </div>

                        <span className="text-sm text-gray-500">
                            Rendement en tonnes
                        </span>

                    </div>


                    {/* Graphique */}

                    <div className="w-full h-80">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <BarChart
                                data={comparaisonSaisons}
                                margin={{
                                    top: 10,
                                    right: 20,
                                    left: 0,
                                    bottom: 10,
                                }}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                />

                                <XAxis
                                    dataKey="parcelle"
                                />

                                <YAxis />

                                <Tooltip
                                    formatter={(value, name) => [
                                        `${value} tonnes`,
                                        name === "saisonActuelle"
                                            ? "Saison actuelle"
                                            : "Saison précédente",
                                    ]}
                                />

                                <Bar
                                    dataKey="saisonActuelle"
                                    name="Saison actuelle"
                                    fill="#16a34a"
                                    radius={[6, 6, 0, 0]}
                                />

                                <Bar
                                    dataKey="saisonPrecedente"
                                    name="Saison précédente"
                                    fill="#93c5fd"
                                    radius={[6, 6, 0, 0]}
                                />
                               

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>
                {/* =====================================
    RÉPARTITION DES CULTURES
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

                    <div className="mb-6">

                        <h3
                            className="text-xl
                       font-bold
                       text-gray-800"
                        >
                            Répartition des cultures
                        </h3>

                        <p
                            className="text-gray-500
                       text-sm
                       mt-1"
                        >
                            Répartition des cultures de votre exploitation
                        </p>

                    </div>


                    <div className="w-full h-80">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <PieChart>

                                <Pie
                                    data={repartitionCultures}
                                    dataKey="valeur"
                                    nameKey="nom"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={110}
                                    label={({ nom, valeur }) =>
                                        `${nom} ${valeur}%`
                                    }
                                >

                                    <Cell fill="#16a34a" />

                                    <Cell fill="#92400e" />

                                </Pie>

                                <Tooltip
                                    formatter={(value) => [
                                        `${value}%`,
                                        "Part",
                                    ]}
                                />

                                <Legend />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>

                </div>
                {/* =====================================
    DERNIÈRES INTERVENTIONS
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

                    <div className="mb-6">

                        <h3
                            className="text-xl
                       font-bold
                       text-gray-800"
                        >
                            Dernières interventions
                        </h3>

                        <p
                            className="text-gray-500
                       text-sm
                       mt-1"
                        >
                            Historique des dernières opérations agricoles
                        </p>

                    </div>


                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead>

                                <tr
                                    className="border-b
                               border-gray-200
                               text-left"
                                >

                                    <th
                                        className="py-3
                                   px-4
                                   text-sm
                                   font-semibold
                                   text-gray-600"
                                    >
                                        Intervention
                                    </th>

                                    <th
                                        className="py-3
                                   px-4
                                   text-sm
                                   font-semibold
                                   text-gray-600"
                                    >
                                        Parcelle
                                    </th>

                                    <th
                                        className="py-3
                                   px-4
                                   text-sm
                                   font-semibold
                                   text-gray-600"
                                    >
                                        Description
                                    </th>

                                    <th
                                        className="py-3
                                   px-4
                                   text-sm
                                   font-semibold
                                   text-gray-600"
                                    >
                                        Date
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {dernieresInterventions.map((intervention) => (

                                    <tr
                                        key={intervention.id}
                                        className="border-b
                                   border-gray-100
                                   hover:bg-gray-50
                                   transition"
                                    >

                                        <td className="py-4 px-4">

                                            <span
                                                className="inline-flex
                                           px-3
                                           py-1
                                           rounded-full
                                           bg-green-100
                                           text-green-700
                                           text-sm
                                           font-medium"
                                            >
                                                {intervention.type}
                                            </span>

                                        </td>


                                        <td
                                            className="py-4
                                       px-4
                                       text-sm
                                       font-medium
                                       text-gray-800"
                                        >
                                            {intervention.parcelle}
                                        </td>


                                        <td
                                            className="py-4
                                       px-4
                                       text-sm
                                       text-gray-500"
                                        >
                                            {intervention.description}
                                        </td>


                                        <td
                                            className="py-4
                                       px-4
                                       text-sm
                                       text-gray-500"
                                        >
                                            {intervention.date}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>



                {/* =====================================
    ZONE D'ANALYSE
====================================== */}

                <div
                    className="grid
               grid-cols-1
               lg:grid-cols-3
               gap-6"
                >

                    {/* =====================================
        ANALYSE DE VOS CULTURES
    ====================================== */}

                    <div
                        className="lg:col-span-2
                   bg-white
                   rounded-2xl
                   p-6
                   border
                   border-gray-100
                   shadow-sm"
                    >

                        <h3
                            className="text-xl
                       font-bold
                       text-gray-800
                       mb-2"
                        >
                            Analyse de vos cultures
                        </h3>

                        <p className="text-gray-500 mb-6">
                            Utilisez l'intelligence artificielle
                            pour analyser une photo de votre plante.
                        </p>

                        <div
                            className="border-2
                       border-dashed
                       border-green-200
                       rounded-2xl
                       p-10
                       text-center
                       bg-green-50"
                        >

                            <FaCamera
                                className="text-4xl
                           text-green-600
                           mx-auto
                           mb-4"
                            />

                            <h4
                                className="text-lg
                           font-semibold
                           text-gray-800"
                            >
                                Nouvelle analyse
                            </h4>

                            <p
                                className="text-gray-500
                           text-sm
                           mt-2
                           mb-5"
                            >
                                Importez une photo de votre plante
                                pour commencer l'analyse.
                            </p>

                            <button
                                className="bg-green-700
                           hover:bg-green-800
                           text-white
                           px-6
                           py-3
                           rounded-xl
                           font-semibold
                           transition"
                            >
                                Analyser une image
                            </button>

                        </div>

                    </div>


                    {/* =====================================
        ALERTES ACTIVES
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
                                    Alertes actives
                                </h3>

                                <p
                                    className="text-sm
                               text-gray-500
                               mt-1"
                                >
                                    Situations nécessitant votre attention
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


                        <div className="space-y-3">

                            {alertesActives.map((alerte) => {

                                let couleur;

                                if (alerte.niveau === "critique") {

                                    couleur = {
                                        container: "bg-red-50 border-red-200",
                                        titre: "text-red-700",
                                        texte: "text-red-600",
                                        badge: "bg-red-100 text-red-700",
                                    };

                                } else if (alerte.niveau === "avertissement") {

                                    couleur = {
                                        container: "bg-yellow-50 border-yellow-200",
                                        titre: "text-yellow-700",
                                        texte: "text-yellow-600",
                                        badge: "bg-yellow-100 text-yellow-700",
                                    };

                                } else {

                                    couleur = {
                                        container: "bg-green-50 border-green-200",
                                        titre: "text-green-700",
                                        texte: "text-green-600",
                                        badge: "bg-green-100 text-green-700",
                                    };

                                }

                                return (

                                    <div
                                        key={alerte.id}
                                        className={`p-4
                                   rounded-xl
                                   border
                                   ${couleur.container}`}
                                    >

                                        <div
                                            className="flex
                                       items-start
                                       justify-between
                                       gap-3"
                                        >

                                            <div>

                                                <h4
                                                    className={`font-semibold
                                               ${couleur.titre}`}
                                                >
                                                    {alerte.titre}
                                                </h4>

                                                <p
                                                    className={`text-sm
                                               mt-1
                                               ${couleur.texte}`}
                                                >
                                                    {alerte.description}
                                                </p>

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


                                        <div
                                            className="flex
                                       justify-between
                                       items-center
                                       mt-3
                                       text-xs
                                       text-gray-500"
                                        >

                                            <span>
                                                {alerte.parcelle}
                                            </span>

                                            <span>
                                                {alerte.date}
                                            </span>

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                    </div>

                </div>


            </main >

        </div >

    );
}


export default Dashboard;