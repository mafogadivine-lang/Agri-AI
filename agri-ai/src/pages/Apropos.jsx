import {
  FaRocket,
  FaBullseye,
  FaUsers,
  FaBrain,
  FaChartLine,
  FaLeaf,
  FaArrowRight,
} from "react-icons/fa";

import { Link } from "react-router-dom";


// ============================================================
// COMPOSANT À PROPOS
// ============================================================

function Apropos() {

  return (

    <main>


      {/* ======================================================
          SECTION HERO
          Présentation générale de la page À propos
      ====================================================== */}

      <section className="bg-green-50 py-24">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="text-green-700 font-semibold uppercase tracking-wider">
            À propos d'Agri-AI
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mt-5">
            L'intelligence artificielle
            <span className="text-green-700">
              {" "}au service de l'agriculture
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600 leading-8">
            Agri-AI est une plateforme intelligente conçue pour accompagner
            les agriculteurs dans la gestion de leurs exploitations grâce
            aux données et à l'intelligence artificielle.
          </p>

        </div>

      </section>


      {/* ======================================================
          SECTION PRÉSENTATION DU PROJET
      ====================================================== */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">


          {/* --------------------------------------------------
              IMAGE
          -------------------------------------------------- */}

          <div className="overflow-hidden rounded-3xl shadow-lg">

            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
              alt="Exploitation agricole"
              className="w-full h-[450px] object-cover
                         hover:scale-105 transition-transform duration-500"
            />

          </div>


          {/* --------------------------------------------------
              TEXTE DE PRÉSENTATION
          -------------------------------------------------- */}

          <div>

            <span className="text-green-700 font-semibold uppercase">
              Notre projet
            </span>

            <h2 className="text-4xl font-bold text-gray-900 mt-4">
              Agri-AI, une nouvelle approche de l'agriculture
            </h2>

            <p className="text-lg text-gray-600 leading-8 mt-6">
              Agri-AI est une plateforme d'aide à la décision destinée
              à accompagner les agriculteurs dans la gestion quotidienne
              de leurs exploitations.
            </p>

            <p className="text-lg text-gray-600 leading-8 mt-5">
              La plateforme permet de centraliser les informations
              concernant les parcelles, les cultures, les semis,
              les arrosages, les traitements et les récoltes.
            </p>

            <p className="text-lg text-gray-600 leading-8 mt-5">
              L'intelligence artificielle intervient également dans
              l'analyse des cultures et des images afin d'identifier
              certaines maladies ou anomalies et de proposer des
              recommandations adaptées.
            </p>

          </div>

        </div>

      </section>


      {/* ======================================================
          SECTION NOTRE MISSION
      ====================================================== */}

      <section className="bg-green-50 py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-green-100
                          flex items-center justify-center">

            <FaBullseye className="text-3xl text-green-700" />

          </div>

          <span className="block text-green-700 font-semibold uppercase mt-6">
            Notre mission
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            Faciliter les décisions agricoles grâce à la technologie
          </h2>

          <p className="text-lg text-gray-600 leading-8 mt-6">
            Notre mission est d'accompagner les agriculteurs dans leurs
            prises de décision en leur fournissant des informations
            claires, organisées et exploitables.
          </p>

          <p className="text-lg text-gray-600 leading-8 mt-5">
            Grâce à l'analyse des données et à l'intelligence artificielle,
            Agri-AI peut contribuer à identifier certaines situations
            préoccupantes, à suivre l'évolution des cultures et à proposer
            des recommandations permettant à l'utilisateur de mieux
            anticiper les problèmes.
          </p>

        </div>

      </section>


      {/* ======================================================
          SECTION NOS VALEURS
          On conserve les trois cartes de ta page actuelle.
      ====================================================== */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          {/* Titre de la section */}

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-green-700 font-semibold uppercase">
              Nos valeurs
            </span>

            <h2 className="text-4xl font-bold text-gray-900 mt-4">
              Ce qui guide la conception d'Agri-AI
            </h2>

            <p className="text-lg text-gray-600 leading-8 mt-5">
              Agri-AI repose sur des principes essentiels qui permettent
              de proposer une solution technologique utile, accessible
              et adaptée aux besoins des utilisateurs.
            </p>

          </div>


          {/* Cartes */}

          <div className="grid md:grid-cols-3 gap-8 mt-16">


            {/* ==================================================
                CARTE 1 : INNOVATION
            ================================================== */}

            <div className="bg-green-50 rounded-3xl p-8 text-center
                            hover:-translate-y-2 hover:shadow-lg
                            transition-all duration-300">

              <div className="w-20 h-20 mx-auto rounded-full bg-green-100
                              flex items-center justify-center">

                <FaRocket className="text-3xl text-green-700" />

              </div>

              <h3 className="text-2xl font-bold text-green-800 mt-6">
                Innovation
              </h3>

              <p className="text-gray-600 leading-7 mt-4">
                Nous exploitons les nouvelles technologies et
                l'intelligence artificielle afin de proposer une
                approche moderne de la gestion agricole.
              </p>

            </div>


            {/* ==================================================
                CARTE 2 : PRÉCISION
            ================================================== */}

            <div className="bg-green-50 rounded-3xl p-8 text-center
                            hover:-translate-y-2 hover:shadow-lg
                            transition-all duration-300">

              <div className="w-20 h-20 mx-auto rounded-full bg-green-100
                              flex items-center justify-center">

                <FaChartLine className="text-3xl text-green-700" />

              </div>

              <h3 className="text-2xl font-bold text-green-800 mt-6">
                Précision
              </h3>

              <p className="text-gray-600 leading-7 mt-4">
                Les données et les résultats d'analyse sont organisés
                afin de fournir des informations plus claires et utiles
                pour le suivi des cultures.
              </p>

            </div>


            {/* ==================================================
                CARTE 3 : SIMPLICITÉ
            ================================================== */}

            <div className="bg-green-50 rounded-3xl p-8 text-center
                            hover:-translate-y-2 hover:shadow-lg
                            transition-all duration-300">

              <div className="w-20 h-20 mx-auto rounded-full bg-green-100
                              flex items-center justify-center">

                <FaUsers className="text-3xl text-green-700" />

              </div>

              <h3 className="text-2xl font-bold text-green-800 mt-6">
                Simplicité
              </h3>

              <p className="text-gray-600 leading-7 mt-4">
                L'interface est pensée pour rester claire et accessible,
                afin que les utilisateurs puissent consulter facilement
                leurs informations agricoles.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================================
          SECTION NOTRE APPROCHE
      ====================================================== */}

      <section className="bg-gray-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-green-700 font-semibold uppercase">
              Notre approche
            </span>

            <h2 className="text-4xl font-bold text-gray-900 mt-4">
              Des données à la décision
            </h2>

            <p className="text-lg text-gray-600 leading-8 mt-5">
              Agri-AI transforme progressivement les informations
              disponibles sur l'exploitation en éléments utiles
              à la compréhension et à la prise de décision.
            </p>

          </div>


          {/* Les quatre étapes */}

          <div className="grid md:grid-cols-4 gap-8 mt-16">


            {/* Étape 1 */}

            <div className="text-center">

              <div className="text-5xl font-bold text-green-200">
                01
              </div>

              <FaLeaf className="text-3xl text-green-700 mx-auto mt-4" />

              <h3 className="text-xl font-bold mt-4">
                Collecter
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                Les informations relatives aux parcelles et aux
                activités agricoles sont enregistrées.
              </p>

            </div>


            {/* Étape 2 */}

            <div className="text-center">

              <div className="text-5xl font-bold text-green-200">
                02
              </div>

              <FaChartLine className="text-3xl text-green-700 mx-auto mt-4" />

              <h3 className="text-xl font-bold mt-4">
                Analyser
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                Les données et les images peuvent être analysées
                afin d'identifier certaines situations.
              </p>

            </div>


            {/* Étape 3 */}

            <div className="text-center">

              <div className="text-5xl font-bold text-green-200">
                03
              </div>

              <FaBrain className="text-3xl text-green-700 mx-auto mt-4" />

              <h3 className="text-xl font-bold mt-4">
                Comprendre
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                Les résultats sont présentés de manière claire
                afin de faciliter leur compréhension.
              </p>

            </div>


            {/* Étape 4 */}

            <div className="text-center">

              <div className="text-5xl font-bold text-green-200">
                04
              </div>

              <FaBullseye className="text-3xl text-green-700 mx-auto mt-4" />

              <h3 className="text-xl font-bold mt-4">
                Décider
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                L'utilisateur dispose d'informations pour orienter
                ses décisions agricoles.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================================
          SECTION VISION
      ====================================================== */}

      <section className="bg-green-900 text-white py-24">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <FaBrain className="text-5xl text-green-300 mx-auto" />

          <h2 className="text-4xl font-bold mt-6">
            Notre vision
          </h2>

          <p className="text-xl text-green-100 leading-9 mt-6">
            Contribuer à une agriculture plus intelligente, plus
            préventive et mieux informée en mettant les données et
            l'intelligence artificielle au service des agriculteurs.
          </p>

        </div>

      </section>


      {/* ======================================================
          CALL TO ACTION FINAL
      ====================================================== */}

      <section className="bg-green-50 py-20">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-gray-900">
            Découvrez ce qu'Agri-AI peut vous apporter
          </h2>

          <p className="text-lg text-gray-600 leading-8 mt-5">
            Explorez les fonctionnalités de notre plateforme et
            découvrez comment Agri-AI peut accompagner la gestion
            de votre exploitation.
          </p>

          <Link
            to="/services"
            className="inline-flex items-center gap-3 mt-8
                       bg-green-700 text-white
                       px-7 py-3 rounded-lg font-semibold
                       hover:bg-green-800 transition"
          >
            Découvrir nos services

            <FaArrowRight />

          </Link>

        </div>

      </section>

    </main>

  );
}


// ============================================================
// EXPORT DU COMPOSANT
// ============================================================

export default Apropos;