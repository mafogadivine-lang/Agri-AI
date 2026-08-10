import { useState } from "react";

import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaLeaf,
    FaRobot,
    FaChartLine,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";

import { Link } from "react-router-dom";


function Inscription() {

    // ==========================================
    // ÉTATS
    // ==========================================

    const [countryCode, setCountryCode] = useState("+237");

    const [phone, setPhone] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [passwordError, setPasswordError] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    // ==========================================
    // SOUMISSION DU FORMULAIRE
    // ==========================================

    const handleSubmit = (e) => {

        e.preventDefault();

        // Vérification des mots de passe

        if (password !== confirmPassword) {

            setPasswordError(
                "Les deux mots de passe ne sont pas identiques."
            );

            return;
        }

        // Si les deux mots de passe sont identiques

        setPasswordError("");

        console.log("Les mots de passe sont identiques.");

        // Pour l'instant, l'inscription n'est pas encore
        // envoyée à la base de données.
    };


    // ==========================================
    // COMPOSANT
    // ==========================================

    return (

        <div className="min-h-screen bg-gray-50 flex">


            {/* =====================================================
                PARTIE GAUCHE
            ====================================================== */}

            <div
                className="hidden lg:flex
                           lg:w-1/2
                           bg-green-800
                           text-white
                           relative
                           overflow-hidden"
            >

                {/* Décoration */}

                <div
                    className="absolute
                               -top-24
                               -left-24
                               w-72
                               h-72
                               bg-green-700
                               rounded-full
                               opacity-50"
                >
                </div>


                <div
                    className="absolute
                               -bottom-32
                               -right-32
                               w-96
                               h-96
                               bg-green-900
                               rounded-full
                               opacity-50"
                >
                </div>


                {/* Contenu gauche */}

                <div
                    className="relative
                               z-10
                               flex
                               flex-col
                               justify-center
                               px-16
                               py-12
                               max-w-2xl
                               mx-auto"
                >


                    {/* LOGO */}

                    <div
                        className="flex
                                   items-center
                                   gap-4
                                   mb-10"
                    >

                        <div
                            className="w-16
                                       h-16
                                       rounded-2xl
                                       bg-white/10
                                       flex
                                       items-center
                                       justify-center"
                        >

                            <FaLeaf
                                className="text-4xl
                                           text-green-300"
                            />

                        </div>


                        <div>

                            <h1 className="text-3xl font-bold">
                                Agri-AI
                            </h1>

                            <p className="text-green-300">
                                Agriculture intelligente
                            </p>

                        </div>

                    </div>


                    {/* TITRE */}

                    <h2
                        className="text-5xl
                                   font-bold
                                   leading-tight
                                   mb-6"
                    >

                        Rejoignez une nouvelle génération
                        d'agriculture.

                    </h2>


                    {/* DESCRIPTION */}

                    <p
                        className="text-green-100
                                   text-lg
                                   leading-8
                                   mb-10"
                    >

                        Créez votre compte Agri-AI et bénéficiez
                        d'outils intelligents pour suivre vos cultures,
                        détecter les problèmes et prendre de meilleures
                        décisions agricoles.

                    </p>


                    {/* AVANTAGES */}

                    <div className="space-y-6">


                        {/* ANALYSE */}

                        <div
                            className="flex
                                       items-center
                                       gap-4"
                        >

                            <div
                                className="w-12
                                           h-12
                                           rounded-xl
                                           bg-white/10
                                           flex
                                           items-center
                                           justify-center"
                            >

                                <FaLeaf
                                    className="text-green-300
                                               text-xl"
                                />

                            </div>


                            <div>

                                <h3 className="font-bold">
                                    Analyse des cultures
                                </h3>

                                <p className="text-green-200 text-sm">
                                    Suivez l'état de vos cultures.
                                </p>

                            </div>

                        </div>


                        {/* IA */}

                        <div
                            className="flex
                                       items-center
                                       gap-4"
                        >

                            <div
                                className="w-12
                                           h-12
                                           rounded-xl
                                           bg-white/10
                                           flex
                                           items-center
                                           justify-center"
                            >

                                <FaRobot
                                    className="text-green-300
                                               text-xl"
                                />

                            </div>


                            <div>

                                <h3 className="font-bold">
                                    Intelligence artificielle
                                </h3>

                                <p className="text-green-200 text-sm">
                                    Détectez les problèmes grâce à l'IA.
                                </p>

                            </div>

                        </div>


                        {/* DÉCISIONS */}

                        <div
                            className="flex
                                       items-center
                                       gap-4"
                        >

                            <div
                                className="w-12
                                           h-12
                                           rounded-xl
                                           bg-white/10
                                           flex
                                           items-center
                                           justify-center"
                            >

                                <FaChartLine
                                    className="text-green-300
                                               text-xl"
                                />

                            </div>


                            <div>

                                <h3 className="font-bold">
                                    Décisions intelligentes
                                </h3>

                                <p className="text-green-200 text-sm">
                                    Améliorez le suivi de votre exploitation.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>



            {/* =====================================================
                PARTIE DROITE
            ====================================================== */}

            <div
                className="w-full
                           lg:w-1/2
                           flex
                           items-center
                           justify-center
                           px-6
                           py-12"
            >

                <div className="w-full max-w-xl">


                    {/* EN-TÊTE */}

                    <div className="mb-8">

                        <p
                            className="text-green-700
                                       font-semibold
                                       mb-2"
                        >

                            Bienvenue sur Agri-AI

                        </p>


                        <h2
                            className="text-4xl
                                       font-bold
                                       text-gray-800"
                        >

                            Créer un compte

                        </h2>


                        <p className="text-gray-500 mt-3">

                            Remplissez les informations ci-dessous
                            pour rejoindre la plateforme.

                        </p>

                    </div>



                    {/* =================================================
                        FORMULAIRE
                    ================================================== */}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >


                        {/* ==============================
                            NOM
                        =============================== */}

                        <div>

                            <label
                                className="block
                                           text-sm
                                           font-semibold
                                           text-gray-700
                                           mb-2"
                            >

                                Nom complet

                            </label>


                            <div className="relative">

                                <FaUser
                                    className="absolute
                                               left-4
                                               top-1/2
                                               -translate-y-1/2
                                               text-green-600"
                                />


                                <input
                                    type="text"
                                    required
                                    placeholder="Entrez votre nom complet"
                                    className="w-full
                                               border
                                               border-gray-300
                                               rounded-xl
                                               py-3
                                               pl-12
                                               pr-4
                                               outline-none
                                               focus:border-green-600
                                               focus:ring-2
                                               focus:ring-green-100
                                               transition"
                                />

                            </div>

                        </div>



                        {/* ==============================
                            EMAIL
                        =============================== */}

                        <div>

                            <label
                                className="block
                                           text-sm
                                           font-semibold
                                           text-gray-700
                                           mb-2"
                            >

                                Adresse e-mail

                            </label>


                            <div className="relative">

                                <FaEnvelope
                                    className="absolute
                                               left-4
                                               top-1/2
                                               -translate-y-1/2
                                               text-green-600"
                                />


                                <input
                                    type="email"
                                    required
                                    placeholder="exemple@email.com"
                                    className="w-full
                                               border
                                               border-gray-300
                                               rounded-xl
                                               py-3
                                               pl-12
                                               pr-4
                                               outline-none
                                               focus:border-green-600
                                               focus:ring-2
                                               focus:ring-green-100
                                               transition"
                                />

                            </div>

                        </div>



                        {/* ==============================
                            PAYS
                        =============================== */}

                        <div>

                            <label
                                className="block
                                           text-sm
                                           font-semibold
                                           text-gray-700
                                           mb-2"
                            >

                                Pays

                            </label>


                            <select
                                value={countryCode}
                                onChange={(e) =>
                                    setCountryCode(e.target.value)
                                }
                                required
                                className="w-full
                                           border
                                           border-gray-300
                                           rounded-xl
                                           py-3
                                           px-4
                                           bg-white
                                           outline-none
                                           focus:border-green-600
                                           focus:ring-2
                                           focus:ring-green-100
                                           transition"
                            >

                                <option value="+237">
                                    🇨🇲 Cameroun (+237)
                                </option>

                                <option value="+225">
                                    🇨🇮 Côte d'Ivoire (+225)
                                </option>

                                <option value="+221">
                                    🇸🇳 Sénégal (+221)
                                </option>

                                <option value="+234">
                                    🇳🇬 Nigeria (+234)
                                </option>

                                <option value="+233">
                                    🇬🇭 Ghana (+233)
                                </option>

                                <option value="+228">
                                    🇹🇬 Togo (+228)
                                </option>

                                <option value="+229">
                                    🇧🇯 Bénin (+229)
                                </option>

                                <option value="+226">
                                    🇧🇫 Burkina Faso (+226)
                                </option>

                                <option value="+223">
                                    🇲🇱 Mali (+223)
                                </option>

                                <option value="+224">
                                    🇬🇳 Guinée (+224)
                                </option>

                                <option value="+241">
                                    🇬🇦 Gabon (+241)
                                </option>

                                <option value="+242">
                                    🇨🇬 Congo (+242)
                                </option>

                                <option value="+243">
                                    🇨🇩 RD Congo (+243)
                                </option>

                                <option value="+236">
                                    🇨🇫 République centrafricaine (+236)
                                </option>

                                <option value="+235">
                                    🇹🇩 Tchad (+235)
                                </option>

                                <option value="+227">
                                    🇳🇪 Niger (+227)
                                </option>

                                <option value="+33">
                                    🇫🇷 France (+33)
                                </option>

                                <option value="+49">
                                    🇩🇪 Allemagne (+49)
                                </option>

                                <option value="+32">
                                    🇧🇪 Belgique (+32)
                                </option>

                                <option value="+41">
                                    🇨🇭 Suisse (+41)
                                </option>

                                <option value="+44">
                                    🇬🇧 Royaume-Uni (+44)
                                </option>

                                <option value="+39">
                                    🇮🇹 Italie (+39)
                                </option>

                                <option value="+34">
                                    🇪🇸 Espagne (+34)
                                </option>

                                <option value="+351">
                                    🇵🇹 Portugal (+351)
                                </option>

                                <option value="+1">
                                    🇨🇦 Canada (+1)
                                </option>

                            </select>

                        </div>



                        {/* ==============================
                            TÉLÉPHONE
                        =============================== */}

                        <div>

                            <label
                                className="block
                                           text-sm
                                           font-semibold
                                           text-gray-700
                                           mb-2"
                            >

                                Numéro de téléphone

                            </label>


                            <div className="flex">


                                {/* INDICATIF */}

                                <div
                                    className="flex
                                               items-center
                                               bg-gray-100
                                               border
                                               border-gray-300
                                               border-r-0
                                               rounded-l-xl
                                               px-4
                                               font-semibold
                                               text-gray-700"
                                >

                                    {countryCode}

                                </div>


                                {/* NUMÉRO */}

                                <div className="relative flex-1">

                                    <FaPhone
                                        className="absolute
                                                   left-4
                                                   top-1/2
                                                   -translate-y-1/2
                                                   text-green-600"
                                    />


                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) =>
                                            setPhone(e.target.value)
                                        }
                                        required
                                        placeholder="6 XX XX XX XX"
                                        className="w-full
                                                   border
                                                   border-gray-300
                                                   rounded-r-xl
                                                   py-3
                                                   pl-12
                                                   pr-4
                                                   outline-none
                                                   focus:border-green-600
                                                   focus:ring-2
                                                   focus:ring-green-100
                                                   transition"
                                    />

                                </div>

                            </div>

                        </div>



                        {/* ==============================
                            MOT DE PASSE
                        =============================== */}

                        <div>

                            <label
                                className="block
                                           text-sm
                                           font-semibold
                                           text-gray-700
                                           mb-2"
                            >

                                Mot de passe

                            </label>


                            <div className="relative">

                                <FaLock
                                    className="absolute
                                               left-4
                                               top-1/2
                                               -translate-y-1/2
                                               text-green-600"
                                />


                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={password}
                                    onChange={(e) => {

                                        const value = e.target.value;

                                        setPassword(value);

                                        if (
                                            value === confirmPassword
                                        ) {

                                            setPasswordError("");

                                        }

                                    }}
                                    required
                                    minLength={8}
                                    placeholder="Minimum 8 caractères"
                                    className="w-full
                                               border
                                               border-gray-300
                                               rounded-xl
                                               py-3
                                               pl-12
                                               pr-12
                                               outline-none
                                               focus:border-green-600
                                               focus:ring-2
                                               focus:ring-green-100
                                               transition"
                                />


                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    className="absolute
                                               right-4
                                               top-1/2
                                               -translate-y-1/2
                                               text-gray-500
                                               hover:text-green-600"
                                >

                                    {showPassword
                                        ? <FaEyeSlash />
                                        : <FaEye />
                                    }

                                </button>

                            </div>

                        </div>



                        {/* ==============================
                            CONFIRMATION
                        =============================== */}

                        <div>

                            <label
                                className="block
                                           text-sm
                                           font-semibold
                                           text-gray-700
                                           mb-2"
                            >

                                Confirmer le mot de passe

                            </label>


                            <div className="relative">

                                <FaLock
                                    className="absolute
                                               left-4
                                               top-1/2
                                               -translate-y-1/2
                                               text-green-600"
                                />


                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={confirmPassword}
                                    onChange={(e) => {

                                        const value = e.target.value;

                                        setConfirmPassword(value);

                                        if (
                                            value === password
                                        ) {

                                            setPasswordError("");

                                        }

                                    }}
                                    required
                                    minLength={8}
                                    placeholder="Confirmez votre mot de passe"
                                    className={`w-full
                                               border
                                               rounded-xl
                                               py-3
                                               pl-12
                                               pr-12
                                               outline-none
                                               focus:ring-2
                                               transition
                                               ${
                                                   passwordError
                                                       ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                                                       : "border-gray-300 focus:border-green-600 focus:ring-green-100"
                                               }`}
                                />


                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                    className="absolute
                                               right-4
                                               top-1/2
                                               -translate-y-1/2
                                               text-gray-500
                                               hover:text-green-600"
                                >

                                    {showConfirmPassword
                                        ? <FaEyeSlash />
                                        : <FaEye />
                                    }

                                </button>

                            </div>


                            {/* MESSAGE D'ERREUR */}

                            {passwordError && (

                                <p
                                    className="text-red-600
                                               text-sm
                                               mt-2"
                                >

                                    {passwordError}

                                </p>

                            )}

                        </div>



                        {/* ==============================
                            CONDITIONS
                        =============================== */}

                        <div
                            className="flex
                                       items-start
                                       gap-3"
                        >

                            <input
                                type="checkbox"
                                required
                                className="mt-1
                                           w-4
                                           h-4
                                           accent-green-600"
                            />


                            <p className="text-sm text-gray-600">

                                J'accepte les conditions d'utilisation
                                et la politique de confidentialité
                                d'Agri-AI.

                            </p>

                        </div>



                        {/* ==============================
                            BOUTON
                        =============================== */}

                        <button
                            type="submit"
                            className="w-full
                                       bg-green-700
                                       hover:bg-green-800
                                       text-white
                                       font-semibold
                                       py-3
                                       rounded-xl
                                       transition
                                       duration-300
                                       shadow-md
                                       hover:shadow-lg"
                        >

                            Créer mon compte

                        </button>



                        {/* ==============================
                            CONNEXION
                        =============================== */}

                        <p
                            className="text-center
                                       text-gray-600
                                       text-sm"
                        >

                            Vous avez déjà un compte ?

                            <Link
                                to="/connexion"
                                className="text-green-700
                                           font-semibold
                                           hover:text-green-900
                                           ml-1"
                            >

                                Se connecter

                            </Link>

                        </p>


                    </form>

                </div>

            </div>

        </div>

    );

}


export default Inscription;