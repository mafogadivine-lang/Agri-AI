import { FaEnvelope, FaLock,  FaEye,
    FaEyeSlash, FaSeedling } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

function Connexion() {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <section className="min-h-screen bg-green-50 flex items-center justify-center py-16 px-6">

            {/* =====================================================
                CONTENEUR PRINCIPAL
            ====================================================== */}

            <div className="w-full max-w-5xl grid lg:grid-cols-2
                            bg-white rounded-3xl shadow-xl overflow-hidden">


                {/* =================================================
                    PARTIE GAUCHE : PRÉSENTATION
                ================================================== */}

                <div className="hidden lg:flex bg-green-800 text-white
                                p-12 flex-col justify-center">

                    {/* Logo */}

                    <div className="flex items-center gap-3 mb-10">

                        <div className="w-14 h-14 rounded-full bg-green-700
                                        flex items-center justify-center">

                            <FaSeedling className="text-2xl text-green-200" />

                        </div>

                        <div>

                            <h2 className="text-3xl font-bold">
                                Agri-AI
                            </h2>

                            <p className="text-green-300">
                                Agriculture intelligente
                            </p>

                        </div>

                    </div>


                    {/* Texte */}

                    <h1 className="text-4xl font-bold leading-tight mb-6">
                        Bienvenue sur Agri-AI
                    </h1>

                    <p className="text-green-100 text-lg leading-8 mb-8">
                        Connectez-vous à votre espace pour suivre vos
                        exploitations, analyser vos cultures et accéder
                        aux recommandations intelligentes.
                    </p>


                    {/* Avantages */}

                    <div className="space-y-5">

                        <div className="flex items-center gap-4">

                            <div className="w-3 h-3 rounded-full bg-green-300"></div>

                            <p className="text-green-100">
                                Suivi de vos cultures
                            </p>

                        </div>

                        <div className="flex items-center gap-4">

                            <div className="w-3 h-3 rounded-full bg-green-300"></div>

                            <p className="text-green-100">
                                Analyse intelligente
                            </p>

                        </div>

                        <div className="flex items-center gap-4">

                            <div className="w-3 h-3 rounded-full bg-green-300"></div>

                            <p className="text-green-100">
                                Alertes et recommandations
                            </p>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    PARTIE DROITE : FORMULAIRE DE CONNEXION
                ================================================== */}

                <div className="p-8 md:p-12">

                    {/* En-tête */}

                    <div className="text-center mb-10">

                        <h1 className="text-4xl font-bold text-green-800">
                            Connexion
                        </h1>

                        <p className="text-gray-500 mt-3">
                            Connectez-vous à votre espace Agri-AI
                        </p>

                    </div>


                    {/* =================================================
                        FORMULAIRE
                    ================================================== */}

                    <form className="space-y-6">


                        {/* ================================
                            EMAIL
                        ================================= */}

                        <div>

                            <label className="block font-semibold
                                              text-gray-700 mb-2">
                                Adresse e-mail
                            </label>

                            <div className="relative">

                                <FaEnvelope
                                    className="absolute left-4 top-1/2
                                               -translate-y-1/2
                                               text-green-600"
                                />

                                <input required
                                    type="email"
                                    placeholder="exemple@gmail.com"
                                    className="w-full border border-gray-300
                                               rounded-xl py-3 pl-12 pr-4
                                               outline-none
                                               focus:border-green-600
                                               focus:ring-2
                                               focus:ring-green-100
                                               transition"
                                />

                            </div>

                        </div>


                        {/* ================================
                            MOT DE PASSE
                        ================================= */}

                        <div>

                            <div className="flex justify-between items-center mb-2">

                                <label className="font-semibold text-gray-700">
                                    Mot de passe
                                </label>

                                <button
                                    type="button"
                                    className="text-sm text-green-700 hover:text-green-900"
                                >
                                    Mot de passe oublié ?
                                </button>

                            </div>


                            <div className="relative">

                                {/* Icône cadenas */}

                                <FaLock
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600"
                                />


                                {/* Champ mot de passe */}

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Votre mot de passe"
                                    required
                                    className="w-full border border-gray-300
                       rounded-xl py-3 pl-12 pr-12
                       outline-none
                       focus:border-green-600
                       focus:ring-2
                       focus:ring-green-100
                       transition"
                                />


                                {/* Bouton œil */}

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2
                       -translate-y-1/2
                       text-gray-500
                       hover:text-green-700
                       transition"
                                    aria-label={
                                        showPassword
                                            ? "Masquer le mot de passe"
                                            : "Afficher le mot de passe"
                                    }
                                >

                                    {showPassword ? (
                                        <FaEyeSlash />
                                    ) : (
                                        <FaEye />
                                    )}

                                </button>

                            </div>

                        </div>
                    </form>


                    {/* =================================================
                        INSCRIPTION
                    ================================================== */}

                    <div className="text-center mt-8">

                        <p className="text-gray-600">

                            Vous n'avez pas encore de compte ?

                            <Link
                                to="/inscription"
                                className="text-green-700 font-semibold
                                           ml-2 hover:text-green-900"
                            >
                                Créer un compte
                            </Link>

                        </p>

                    </div>


                    {/* =================================================
                        RETOUR À L'ACCUEIL
                    ================================================== */}

                    <div className="text-center mt-6">

                        <Link
                            to="/"
                            className="text-sm text-gray-500
                                       hover:text-green-700 transition"
                        >
                            ← Retour à l'accueil
                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Connexion;