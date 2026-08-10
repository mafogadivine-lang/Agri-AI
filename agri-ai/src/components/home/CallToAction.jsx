import { Link } from "react-router-dom";
import { FaArrowRight, FaLeaf } from "react-icons/fa";

function CallToAction() {
  return (
    <section className="py-24 bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
            <FaLeaf className="text-4xl" />
          </div>
        </div>

        <h2 className="text-5xl font-bold mb-6">
          Prêt à moderniser votre exploitation agricole ?
        </h2>

        <p className="text-xl text-green-100 leading-8 max-w-3xl mx-auto mb-12">
          Gérez vos parcelles, suivez vos cultures, recevez des alertes
          intelligentes et prenez de meilleures décisions grâce à
          l'intelligence artificielle d'Agri-AI.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">

          <Link
            to="/login"
            className="bg-white text-green-700 px-8 py-4 rounded-xl font-bold hover:bg-green-100 transition duration-300 flex items-center justify-center gap-3"
          >
            Commencer maintenant
            <FaArrowRight />
          </Link>

          <Link
            to="/services"
            className="border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-green-700 transition duration-300"
          >
            Découvrir les services
          </Link>

        </div>

      </div>
    </section>
  );
}

export default CallToAction;
