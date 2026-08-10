import farmer from "../../assets/images/farmer-tablet.jpg";
import ai from "../../assets/images/ai-agriculture.jpg";
import dashboard from "../../assets/images/dashboard-farm.jpg";

function WhyChoose() {
  return (
    <section className="py-24 bg-white">

      {/* ========================= */}
      {/* Conteneur principal */}
      {/* ========================= */}

      <div className="max-w-7xl mx-auto px-6">

        {/* ========================= */}
        {/* Titre */}
        {/* ========================= */}

        <div className="text-center mb-24">

          <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">
            Nos avantages
          </span>

          <h2 className="text-5xl font-bold text-green-800 mt-6 mb-6">
            Pourquoi choisir Agri-AI ?
          </h2>

          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-8">
            Agri-AI est une plateforme intelligente qui accompagne les
            agriculteurs dans la gestion quotidienne de leurs exploitations.
            Grâce à l'intelligence artificielle, aux alertes automatiques
            et à un tableau de bord interactif, elle facilite la prise de
            décision et contribue à améliorer durablement les performances
            agricoles.
          </p>

        </div>

        {/* ====================================================== */}
        {/* Bloc 1 */}
        {/* ====================================================== */}

        <div className="group grid lg:grid-cols-2 gap-12 items-center bg-green-50 rounded-3xl shadow-xl p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 mb-16">

          {/* Image */}

          <div className="overflow-hidden rounded-3xl">

            <img
              src={farmer}
              alt="Agriculteur"
              className="w-full h-[420px] object-cover group-hover:scale-110 transition duration-700"
            />

          </div>

          {/* Texte */}

          <div>

            <span className="bg-green-200 text-green-800 px-4 py-1 rounded-full text-sm font-semibold">
              Gestion intelligente
            </span>

            <h3 className="text-3xl font-bold text-green-800 mt-5 mb-6">
              🛡️ Une plateforme fiable
            </h3>

            <p className="text-gray-700 leading-9 text-justify mb-8">

              Agri-AI est conçue pour offrir une gestion centralisée,
              sécurisée et organisée de votre exploitation agricole.
              Toutes les informations concernant les parcelles,
              les cultures, les semis, les arrosages, les traitements,
              les engrais et les récoltes sont regroupées dans une
              plateforme unique afin de simplifier votre travail
              quotidien et de garantir un meilleur suivi de vos activités.

            </p>

            <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl transition">
              En savoir plus
            </button>

          </div>

        </div>

        {/* ====================================================== */}
        {/* Bloc 2 */}
        {/* ====================================================== */}

        <div className="group grid lg:grid-cols-2 gap-12 items-center bg-emerald-50 rounded-3xl shadow-xl p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 mb-16">

          {/* Texte */}

          <div className="order-2 lg:order-1">

            <span className="bg-emerald-200 text-emerald-800 px-4 py-1 rounded-full text-sm font-semibold">
              Intelligence artificielle
            </span>

            <h3 className="text-3xl font-bold text-green-800 mt-5 mb-6">
              🤖 Une IA qui vous accompagne
            </h3>

            <p className="text-gray-700 leading-9 text-justify mb-8">

              Grâce à son moteur d'intelligence artificielle,
              Agri-AI analyse les données agricoles ainsi que les
              images des cultures. Le système peut détecter certaines
              maladies, reconnaître des anomalies visibles sur les
              plantes et proposer des recommandations adaptées afin
              d'aider les agriculteurs à intervenir rapidement et à
              réduire les pertes de production.

            </p>

            <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl transition">
              En savoir plus
            </button>

          </div>

          {/* Image */}

          <div className="overflow-hidden rounded-3xl order-1 lg:order-2">

            <img
              src={ai}
              alt="Intelligence artificielle"
              className="w-full h-[420px] object-cover group-hover:scale-110 transition duration-700"
            />

          </div>

        </div>

        {/* ====================================================== */}
        {/* Bloc 3 */}
        {/* ====================================================== */}

        <div className="group grid lg:grid-cols-2 gap-12 items-center bg-lime-50 rounded-3xl shadow-xl p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">

          {/* Image */}

          <div className="overflow-hidden rounded-3xl">

            <img
              src={dashboard}
              alt="Tableau de bord"
              className="w-full h-[420px] object-cover group-hover:scale-110 transition duration-700"
            />

          </div>

          {/* Texte */}

          <div>

            <span className="bg-lime-200 text-lime-800 px-4 py-1 rounded-full text-sm font-semibold">
              Tableau de bord
            </span>

            <h3 className="text-3xl font-bold text-green-800 mt-5 mb-6">
              📊 Un accompagnement intelligent
            </h3>

            <p className="text-gray-700 leading-9 text-justify mb-8">

              Agri-AI accompagne les agriculteurs grâce à un tableau
              de bord interactif et un système d'alertes automatiques.
              Les utilisateurs sont informés en temps réel des événements
              importants tels que les besoins d'arrosage, les retards
              de récolte ou les anomalies détectées. Les statistiques
              permettent également d'analyser les performances des
              cultures afin d'améliorer progressivement les rendements.

            </p>

            <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl transition">
              En savoir plus
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChoose;