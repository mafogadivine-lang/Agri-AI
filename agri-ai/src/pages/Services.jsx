import {
  FaSeedling,
  FaCamera,
  FaFileAlt,
  FaMapMarkedAlt,
  FaChartLine,
  FaBell,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Services() {
  return (
    <main className="bg-white">
      <section className="bg-green-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center ">
          <p className="font-semibold uppercase text-green-700 tracking-wider">
            Nos Services
          </p>
          <h1 className="text-4xl md:6xl font-bold text-green-900 mt-4">
            Des outils intelligents pour mieux gérer votre exploitation
          </h1>
          <p className="max-w-3xl max-auto leading-8 text-gray-600 mt-6 text-lg">
            Agri-AI ressemble plusieurs fonctionnalités permettant de centraliser les informations agricoles, suivre les cultures,
            analyser leur état et accompagner l'agriculture dans ses décisions quotidiennes.
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="font-semibold text-green-800 text-3xl md:text-4xl ">
            Une plateforme pensée pour les besoins de l'agriculteur
          </h2>
          <p className="text-gray-600 mt-6 leading-8 text-lg">
            De la gestion des parcelles au diagnostic assisté par l'intelligence artificielle, Agri-AI propose des outils
            complémentaires pour suivre exploitation depuis une seule plateforme.
          </p>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto  px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-green-100 rounded-2xl items-center justify-center flex mt-6">
                <FaSeedling className="text-3xl text-green-700" />
              </div>
              <p className="text-green-700 font-semibold">
                SERVICE 01
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Analyse des cultures
              </h2>
              <p className="text-gray-600 leading-8 text-lg mt-6">
                Agri-AI  permet de suivre l'état et l'évolution de vos cultures à partir des informations enregistrées dans la plateforme.
                L'objectif est de vous donner une vision plus claire de la situation de votre exploitation.
              </p>
              <ul className="mt-6 space-y-3 text-gray-600">
                <li>✓ suivi de l'état de vos cultures</li>
                <li>✓ consultation des informations agricoles</li>
                <li>✓ Meilleur visibilité sur l'évolution des cultures</li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-3XL min-h-[300px] flex justify-center items-center p-10">
              <FaSeedling className="text-8xl text-green-700" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6 ">
          <div className="grid md:grid-cols-2 items-center">
            <div className="bg-green-50 rounded-3xl flex justify-center p-10 min-h-[300px] items-center md:order-1">
              <FaCamera className="text-8xl text-green-700" />
            </div>
            <div className="md:order-2">
              <p className="text-green-700 font-semibold">
                Services 02
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Diagnostic sanitaire par IA
              </h2>
              <p className="text-gray-600 text-lg leading-8 mt-6">
                L'utilisateur peut transmettre une image d'une plante
                afin que le système d'intelligence artificielle analyse
                son état. Le diagnostic peut permettre d'identifier
                certaines maladies ou anomalies et de fournir des
                recommandations adaptées.
              </p>
              <ul className="mt-6 space-y-3 text-gray-600">

                <li>✓ Analyse d'images de plantes</li>
                <li>✓ Identification de certaines maladies</li>
                <li>✓ Recommandations après analyse</li>

              </ul>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICE 3 — Rapports intelligents
      ===================================================== */}

      <section className="py-16 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>

              <div className="w-16 h-16 bg-green-100 rounded-2xl
                              flex items-center justify-center mb-6">

                <FaFileAlt className="text-3xl text-green-700" />

              </div>

              <p className="text-green-700 font-semibold">
                SERVICE 03
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Rapports intelligents
              </h2>

              <p className="text-gray-600 text-lg leading-8 mt-6">
                Les informations enregistrées et les résultats des
                analyses peuvent être regroupés dans des rapports
                synthétiques. Ces rapports permettent à l'utilisateur
                de mieux comprendre la situation de son exploitation.
              </p>

              <ul className="mt-6 space-y-3 text-gray-600">

                <li>✓ Synthèse des informations importantes</li>
                <li>✓ Lecture simplifiée des résultats</li>
                <li>✓ Aide à la prise de décision</li>

              </ul>

            </div>

            <div className="bg-green-50 rounded-3xl p-10 min-h-[300px]
                            flex items-center justify-center">

              <FaFileAlt className="text-8xl text-green-700" />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICE 4 — Gestion des parcelles
      ===================================================== */}

      <section className="py-16 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div className="bg-green-50 rounded-3xl p-10 min-h-[300px]
                            flex items-center justify-center">

              <FaMapMarkedAlt className="text-8xl text-green-700" />

            </div>
            <div>
              <p className="text-green-700 font-semibold">
                SERVICE 04
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Gestion des parcelles
              </h2>

              <p className="text-gray-600 text-lg leading-8 mt-6">
                La plateforme permet de centraliser les informations
                relatives aux différentes parcelles de l'exploitation.
                L'utilisateur peut ainsi organiser plus facilement
                les données associées à chaque espace agricole.
              </p>

              <ul className="mt-6 space-y-3 text-gray-600">

                <li>✓ Enregistrement des parcelles</li>
                <li>✓ Organisation des informations</li>
                <li>✓ Consultation rapide des données</li>

              </ul>

            </div>

          </div >

        </div >

      </section >


      {/* =====================================================
          SERVICE 5 — Suivi des cultures
      ===================================================== */}

      < section className="py-16 bg-white" >

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>

              <div className="w-16 h-16 bg-green-100 rounded-2xl
                              flex items-center justify-center mb-6">

                <FaChartLine className="text-3xl text-green-700" />

              </div>

              <p className="text-green-700 font-semibold">
                SERVICE 05
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Suivi des cultures
              </h2>

              <p className="text-gray-600 text-lg leading-8 mt-6">
                Agri-AI permet de conserver un historique des principales
                opérations réalisées sur les cultures. L'utilisateur peut
                ainsi suivre les différentes étapes de production et
                mieux organiser ses activités.
              </p>

              <ul className="mt-6 space-y-3 text-gray-600">

                <li>✓ Suivi des semis</li>
                <li>✓ Suivi des arrosages et traitements</li>
                <li>✓ Suivi des récoltes</li>

              </ul>

            </div>

            <div className="bg-green-50 rounded-3xl p-10 min-h-[300px]
                            flex items-center justify-center">

              <FaChartLine className="text-8xl text-green-700" />

            </div>

          </div>

        </div>

      </section >


      {/* =====================================================
          SERVICE 6 — Alertes intelligentes
      ===================================================== */}

      < section className="py-16 bg-gray-50" >

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div className="bg-green-50 rounded-3xl p-10 min-h-[300px]
                            flex items-center justify-center">

              <FaBell className="text-8xl text-green-700" />

            </div>

            <div>

              <p className="text-green-700 font-semibold">
                SERVICE 06
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Alertes intelligentes
              </h2>

              <p className="text-gray-600 text-lg leading-8 mt-6">
                Le système d'alertes permet de signaler les événements
                importants liés au suivi de l'exploitation. L'objectif
                est d'aider l'utilisateur à ne pas oublier certaines
                opérations et à réagir plus rapidement lorsque cela
                est nécessaire.
              </p>

              <ul className="mt-6 space-y-3 text-gray-600">

                <li>✓ Notifications importantes</li>
                <li>✓ Suivi des opérations à effectuer</li>
                <li>✓ Meilleure anticipation des activités</li>

              </ul>

            </div>

          </div>

        </div>

      </section >


      {/* =====================================================
          SECTION FINALE
      ===================================================== */}

      < section className="bg-green-800 py-20" >

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Une exploitation mieux organisée commence par
            une meilleure information.
          </h2>

          <p className="text-green-100 text-lg mt-6 leading-8">
            Centralisez vos données, suivez vos cultures et utilisez
            les outils intelligents d'Agri-AI pour mieux accompagner
            vos décisions agricoles.
          </p>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-3 mt-8
                       bg-white text-green-800 font-semibold
                       px-7 py-3 rounded-lg
                       hover:bg-green-100 transition"
          >
            Accéder à l'application

            <FaArrowRight />

          </Link>

        </div>

      </section >

    </main >
  );
}
export default Services; 