import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="bg-white py-20">

      {/* =====================================================
                EN-TÊTE DE LA PAGE
            ====================================================== */}

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h1 className="text-5xl font-bold text-green-800">
            Contactez-nous
          </h1>

          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-8">
            Une question, une suggestion ou besoin d'assistance ?
            Notre équipe est à votre écoute pour vous accompagner
            dans l'utilisation d'Agri-AI.
          </p>

        </div>


        {/* =====================================================
                    CONTENU PRINCIPAL
                    GAUCHE : INFORMATIONS
                    DROITE : FORMULAIRE
                ====================================================== */}

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">


          {/* =================================================
                        COLONNE GAUCHE : NOS COORDONNÉES
                    ================================================== */}

          <div className="bg-green-50 rounded-3xl p-10">

            <h2 className="text-3xl font-bold text-green-800 mb-6">
              Parlons de votre projet
            </h2>

            <p className="text-gray-600 leading-8 mb-10">
              Vous souhaitez en savoir plus sur Agri-AI,
              comprendre son fonctionnement ou obtenir de
              l'aide concernant l'analyse de vos cultures ?
              N'hésitez pas à nous contacter.
            </p>


            {/* ================================
                            EMAIL
                        ================================= */}

            <div className="flex items-start gap-5 mb-8">

              <div className="w-14 h-14 rounded-full bg-green-100
                                            flex items-center justify-center
                                            flex-shrink-0">

                <FaEnvelope className="text-green-700 text-xl" />

              </div>

              <div>

                <h3 className="font-bold text-lg text-gray-800">
                  Adresse e-mail
                </h3>

                <p className="text-gray-600 mt-1">
                  contact@agri-ai.com
                </p>

              </div>

            </div>


            {/* ================================
                            TÉLÉPHONE
                        ================================= */}

            <div className="flex items-start gap-5 mb-8">

              <div className="w-14 h-14 rounded-full bg-green-100
                                            flex items-center justify-center
                                            flex-shrink-0">

                <FaPhone className="text-green-700 text-xl" />

              </div>

              <div>

                <h3 className="font-bold text-lg text-gray-800">
                  Téléphone
                </h3>

                <p className="text-gray-600 mt-1">
                  +237 6 91 97 53 44
                </p>

              </div>

            </div>


            {/* ================================
                            LOCALISATION
                        ================================= */}

            <div className="flex items-start gap-5 mb-8">

              <div className="w-14 h-14 rounded-full bg-green-100
                                            flex items-center justify-center
                                            flex-shrink-0">

                <FaMapMarkerAlt className="text-green-700 text-xl" />

              </div>

              <div>

                <h3 className="font-bold text-lg text-gray-800">
                  Localisation
                </h3>

                <p className="text-gray-600 mt-1">
                  Yaoundé, Cameroun
                </p>

              </div>

            </div>


            {/* ================================
                            DISPONIBILITÉ
                        ================================= */}

            <div className="flex items-start gap-5">

              <div className="w-14 h-14 rounded-full bg-green-100
                                            flex items-center justify-center
                                            flex-shrink-0">

                <FaClock className="text-green-700 text-xl" />

              </div>

              <div>

                <h3 className="font-bold text-lg text-gray-800">
                  Disponibilité
                </h3>

                <p className="text-gray-600 mt-1">
                  Assistance disponible selon les horaires
                  de la plateforme.
                </p>
                

            </div>


          </div>

        </div>


        {/* =================================================
                        COLONNE DROITE : FORMULAIRE
                    ================================================== */}

        <div className="bg-white border border-gray-200
                                    rounded-3xl shadow-lg p-10">

          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Envoyez-nous un message
          </h2>

          <p className="text-gray-500 mb-8">
            Remplissez le formulaire ci-dessous et indiquez-nous
            comment nous pouvons vous aider.
          </p>


          {/* =================================================
                            FORMULAIRE
                        ================================================== */}

          <form className="space-y-6">


            {/* ================================
                                NOM + EMAIL
                            ================================= */}

            <div className="grid md:grid-cols-2 gap-6">

              {/* Nom */}

              <div>

                <label className="block font-semibold
                                                      text-gray-700 mb-2">
                  Nom complet
                </label>

                <input
                  type="text"
                  placeholder="Votre nom"
                  className="w-full border border-gray-300
                                                   rounded-xl px-4 py-3
                                                   outline-none
                                                   focus:border-green-600
                                                   focus:ring-2
                                                   focus:ring-green-100
                                                   transition"
                />

              </div>


              {/* Email */}

              <div>

                <label className="block font-semibold
                                                      text-gray-700 mb-2">
                  Adresse e-mail
                </label>

                <input
                  type="email"
                  placeholder="exemple@gmail.com"
                  className="w-full border border-gray-300
                                                   rounded-xl px-4 py-3
                                                   outline-none
                                                   focus:border-green-600
                                                   focus:ring-2
                                                   focus:ring-green-100
                                                   transition"
                />

              </div>

            </div>


            {/* ================================
                                TÉLÉPHONE + SUJET
                            ================================= */}

            <div className="grid md:grid-cols-2 gap-6">

              {/* Téléphone */}

              <div>

                <label className="block font-semibold
                                                      text-gray-700 mb-2">
                  Téléphone
                </label>

                <input
                  type="tel"
                  placeholder="6 XX XX XX XX"
                  className="w-full border border-gray-300
                                                   rounded-xl px-4 py-3
                                                   outline-none
                                                   focus:border-green-600
                                                   focus:ring-2
                                                   focus:ring-green-100
                                                   transition"
                />

              </div>


              {/* Sujet */}

              <div>

                <label className="block font-semibold
                                                      text-gray-700 mb-2">
                  Sujet
                </label>

                <input
                  type="text"
                  placeholder="Sujet de votre message"
                  className="w-full border border-gray-300
                                                   rounded-xl px-4 py-3
                                                   outline-none
                                                   focus:border-green-600
                                                   focus:ring-2
                                                   focus:ring-green-100
                                                   transition"
                />

              </div>

            </div>


            {/* ================================
                                MESSAGE
                            ================================= */}

            <div>

              <label className="block font-semibold
                                                  text-gray-700 mb-2">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Écrivez votre message..."
                className="w-full border border-gray-300
                                               rounded-xl px-4 py-3
                                               outline-none resize-none
                                               focus:border-green-600
                                               focus:ring-2
                                               focus:ring-green-100
                                               transition"
              ></textarea>

            </div>


            {/* ================================
                                BOUTON D'ENVOI
                            ================================= */}

            <button
              type="submit"
              className="w-full bg-green-700 text-white
                                           py-4 rounded-xl font-bold text-lg
                                           hover:bg-green-800
                                           hover:-translate-y-1
                                           transition-all duration-300
                                           shadow-md"
            >
              Envoyer le message
            </button>

          </form>

        </div>

      </div>

    </div>

        </section >
    );
}

export default Contact;