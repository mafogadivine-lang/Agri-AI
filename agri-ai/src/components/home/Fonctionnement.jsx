import {
  FaSeedling,
  FaTint,
  FaRobot,
  FaBell,
  FaChartLine,
  FaClipboardCheck,
} from "react-icons/fa";

function Fonctionnement() {
  const etapes = [
    {
      numero: "01",
      icon: <FaSeedling />,
      titre: "Enregistrer les parcelles",
      description:
        "Ajoutez vos parcelles, les cultures, la superficie et les dates de semis.",
    },
    {
      numero: "02",
      icon: <FaTint />,
      titre: "Suivre les cultures",
      description:
        "Saisissez les arrosages, les engrais, les récoltes et les observations.",
    },
    {
      numero: "03",
      icon: <FaRobot />,
      titre: "Analyse intelligente",
      description:
        "Agri-AI analyse les données agricoles et les photos des cultures.",
    },
    {
      numero: "04",
      icon: <FaBell />,
      titre: "Alertes automatiques",
      description:
        "Recevez des alertes en cas de maladie, manque d'eau ou retard de récolte.",
    },
    {
      numero: "05",
      icon: <FaChartLine />,
      titre: "Tableau de bord",
      description:
        "Consultez les statistiques, les rendements et les alertes actives.",
    },
    {
      numero: "06",
      icon: <FaClipboardCheck />,
      titre: "Recommandations",
      description:
        "Le système vous aide à prendre les meilleures décisions agricoles.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-green-800 mb-5">
            Comment fonctionne Agri-AI ?
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-8">
            Agri-AI accompagne l'agriculteur depuis l'enregistrement de son
            exploitation jusqu'à la prise de décision grâce à l'intelligence
            artificielle et aux alertes automatiques.
          </p>
        </div>

        <div className="hidden lg:block h-1 bg-green-300 rounded-full mb-16"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {etapes.map((etape, index) => (
            <div
              key={index}
              className="relative bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >
              <span className="absolute top-5 right-6 text-5xl font-bold text-green-100">
                {etape.numero}
              </span>

              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl text-green-700 mb-6 transition-all duration-300 hover:scale-110 hover:bg-green-700 hover:text-white">
                {etape.icon}
              </div>

              <h3 className="text-2xl font-bold text-green-800 mb-4">
                {etape.titre}
              </h3>

              <p className="text-gray-600 leading-7">
                {etape.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-xl text-gray-700 leading-9 max-w-4xl mx-auto">
            Grâce à cette approche intelligente,
            <span className="font-bold text-green-700"> Agri-AI </span>
            accompagne les agriculteurs dans le suivi de leurs exploitations,
            réduit les risques et facilite la prise de décision grâce aux
            analyses, aux alertes automatiques et au tableau de bord.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Fonctionnement;
