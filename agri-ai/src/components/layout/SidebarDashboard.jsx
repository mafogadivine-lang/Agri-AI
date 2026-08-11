import { NavLink } from "react-router-dom";

import {
    FaHome,
    FaLeaf,
    FaCamera,
    FaHistory,
    FaBell,
    FaCog,
    FaSignOutAlt,
    FaMapMarkedAlt,
    FaSeedling,
} from "react-icons/fa";


// =====================================
// LIENS DU MENU
// =====================================

const liens = [
    { chemin: "/dashboard", libelle: "Tableau de bord", icone: <FaHome /> },
    { chemin: "/parcelles", libelle: "Mes parcelles", icone: <FaMapMarkedAlt /> },
    { chemin: "/cultures", libelle: "Mes cultures", icone: <FaLeaf /> },
    { chemin: "/plantations", libelle: "Mes plantations", icone: <FaSeedling /> },
    { chemin: "/alertes", libelle: "Alertes", icone: <FaBell /> },
    { chemin: "/parametres", libelle: "Paramètres", icone: <FaCog /> },
];


// Classes communes à toutes les entrées du menu

const classeLien = `w-full
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-xl
                    mb-2
                    transition`;


function SidebarDashboard({ nombreAlertes = 0 }) {

    return (

        <aside
            className="w-64
                       bg-green-900
                       text-white
                       hidden
                       md:flex
                       flex-col"
        >

            {/* =====================================
                LOGO
            ====================================== */}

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


                {liens.map((lien) => (

                    <NavLink
                        key={lien.chemin}
                        to={lien.chemin}
                        className={({ isActive }) =>
                            `${classeLien} ${isActive
                                ? "bg-green-700 text-white"
                                : "text-green-100 hover:bg-green-800"
                            }`
                        }
                    >

                        {lien.icone}

                        <span>
                            {lien.libelle}
                        </span>

                        {/* Compteur d'alertes non lues */}

                        {lien.chemin === "/alertes" && nombreAlertes > 0 && (

                            <span
                                className="ml-auto
                                           w-6
                                           h-6
                                           rounded-full
                                           bg-red-500
                                           text-white
                                           text-xs
                                           flex
                                           items-center
                                           justify-center"
                            >
                                {nombreAlertes}
                            </span>

                        )}

                    </NavLink>

                ))}


                {/* Pages non encore développées */}

                <button
                    className={`${classeLien} text-green-100 hover:bg-green-800`}
                >

                    <FaCamera />

                    <span>
                        Analyse d'image
                    </span>

                </button>

                <button
                    className={`${classeLien} text-green-100 hover:bg-green-800`}
                >

                    <FaHistory />

                    <span>
                        Historique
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

    );
}

export default SidebarDashboard;
