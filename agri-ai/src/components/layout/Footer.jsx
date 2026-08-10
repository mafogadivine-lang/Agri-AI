import {
  FaLeaf,
  FaBell,
  FaChartLine,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaReact,
  FaPython,
  FaDatabase,
} from "react-icons/fa";

import { SiPhp, SiTailwindcss } from "react-icons/si";

import { MdSmartToy } from "react-icons/md";

import { Link } from "react-router-dom";

// =======================
// Composant Footer
// =======================

function Footer() {
  return (

    <footer className="bg-green-900 text-white pt-20">

      {/* Conteneur principal */}

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">

          {/* Gestion des cultures */}
          <div className="bg-green-800 rounded-2xl p-6 text-center hover:bg-green-700 hover:-translate-y-2 transition-all duration-300 shadow-lg">

            <FaLeaf className="text-5xl text-green-300 mx-auto mb-4" />

            <h3 className="text-xl font-bold mb-3">
              Gestion des cultures
            </h3>

            <p className="text-green-100 text-sm leading-7">
              Organisez efficacement vos parcelles, cultures, semis,
              traitements, récoltes et l'ensemble de vos activités agricoles.
            </p>

          </div>

          {/* Diagnostic IA */}
          <div className="bg-green-800 rounded-2xl p-6 text-center hover:bg-green-700 hover:-translate-y-2 transition-all duration-300 shadow-lg">

            <MdSmartToy className="text-5xl text-green-300 mx-auto mb-4" />

            <h3 className="text-xl font-bold mb-3">
              Diagnostic IA
            </h3>

            <p className="text-green-100 text-sm leading-7">
              Analyse intelligente des images des plantes afin
              d'identifier rapidement les maladies et anomalies.
            </p>

          </div>

          {/* Alertes */}
          <div className="bg-green-800 rounded-2xl p-6 text-center hover:bg-green-700 hover:-translate-y-2 transition-all duration-300 shadow-lg">

            <FaBell className="text-5xl text-green-300 mx-auto mb-4" />

            <h3 className="text-xl font-bold mb-3">
              Alertes intelligentes
            </h3>

            <p className="text-green-100 text-sm leading-7">
              Recevez automatiquement des notifications sur les
              événements importants de votre exploitation.
            </p>

          </div>

          {/* Tableau de bord */}
          <div className="bg-green-800 rounded-2xl p-6 text-center hover:bg-green-700 hover:-translate-y-2 transition-all duration-300 shadow-lg">

            <FaChartLine className="text-5xl text-green-300 mx-auto mb-4" />

            <h3 className="text-xl font-bold mb-3">
              Tableau de bord
            </h3>

            <p className="text-green-100 text-sm leading-7">
              Visualisez vos statistiques agricoles grâce à un
              tableau de bord clair et interactif.
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ===================================================== */}
          {/* Colonne 1 : Présentation */}
          {/* ===================================================== */}

          <div>

            <div className="flex items-center gap-4 mb-6">

              <div className="w-16 h-16 rounded-full bg-green-700 flex items-center justify-center text-3xl">

                🌱

              </div>

              <div>

                <h2 className="text-3xl font-bold">
                  Agri-AI
                </h2>

                <p className="text-green-300">
                  Version 1.0
                </p>

              </div>

            </div>

            <p className="leading-8 text-green-100 text-justify">

              Agri-AI est une plateforme intelligente qui accompagne les
              agriculteurs dans la gestion de leurs exploitations grâce
              à l'intelligence artificielle, au suivi des cultures et
              aux outils d'analyse décisionnelle.

            </p>

          </div>

          {/* ===================================================== */}
          {/* Colonne 2 : Navigation */}
          {/* ===================================================== */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Navigation
            </h3>

            <ul className="space-y-4">

              <li>
                <Link
                  to="/"
                  className="hover:text-green-300 transition duration-300"
                >
                  Accueil
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-green-300 transition duration-300"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/a-propos"
                  className="hover:text-green-300 transition duration-300"
                >
                  À propos
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-green-300 transition duration-300"
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>
          <div>

            <h3 className="text-2xl font-bold mb-6">
              Technologies
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3 hover:text-green-300 transition">

                <FaReact className="text-cyan-400 text-xl" />

                <span>React.js</span>

              </div>

              <div className="flex items-center gap-3 hover:text-green-300 transition">

                <SiTailwindcss className="text-sky-400 text-xl" />

                <span>Tailwind CSS</span>

              </div>

              <div className="flex items-center gap-3 hover:text-green-300 transition">

                <SiPhp className="text-indigo-300 text-xl" />

                <span>PHP</span>

              </div>

              <div className="flex items-center gap-3 hover:text-green-300 transition">

                <FaDatabase className="text-orange-300 text-xl" />

                <span>MySQL</span>

              </div>

              <div className="flex items-center gap-3 hover:text-green-300 transition">

                <FaPython className="text-yellow-300 text-xl" />

                <span>Python</span>

              </div>

              <div className="flex items-center gap-3 hover:text-green-300 transition">

                <MdSmartToy className="text-green-300 text-xl" />

                <span>Intelligence Artificielle</span>

              </div>

            </div>

          </div>

          {/* ===================================================== */}
          {/* Colonne 4 : Contact */}
          {/* ===================================================== */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <FaEnvelope className="text-green-300 mt-1" />

                <div>

                  <p className="font-semibold">
                    Email
                  </p>

                  <p className="text-green-100 text-sm">
                    contact@agri-ai.com
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-3">

                <FaPhone className="text-green-300 mt-1" />

                <div>

                  <p className="font-semibold">
                    Téléphone
                  </p>

                  <p className="text-green-100 text-sm">
                    +237 6 XX XX XX XX
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-3">

                <FaMapMarkerAlt className="text-green-300 mt-1" />

                <div>

                  <p className="font-semibold">
                    Adresse
                  </p>

                  <p className="text-green-100 text-sm">
                    Douala, Cameroun
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
        <hr className="border-green-700 my-12" />
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pb-8">

          {/* Copyright */}

          <div>

            <p className="text-green-200 text-center lg:text-left">

              © {new Date().getFullYear()} Agri-AI.
              Tous droits réservés.

            </p>

          </div>

          {/* Version */}

          <div className="bg-green-800 px-5 py-2 rounded-full shadow-md">

            <span className="text-green-200 font-medium">

              🌱 Version 1.0

            </span>

          </div>

        </div>

      </div>

    </footer>

  );
}

export default Footer;

