import { FaCamera } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";
import { FaSeedling } from "react-icons/fa";

function ServicesSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-green-800 mb-6 text-center">
        Nos Services
      </h1>
      <h2 className="text-gray-600 text-center mb-12">
        Des solutions intelligentes pour une agriculture plus performante
      </h2>
      <p className="leading-8 max-w-3xl mx-auto mt-6 text-gray-600 text-lg ">
        Agri-AI met l'intelligence artificielle et des outils numériques au service des agriculteurs pour faciiter
        la suivi des cultures, détecter les problèmes et améliorer la prise de décision.
      </p>
      <div className="max-w-7xl mx-auto px-6 mt-14"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-green-50 hover:shadow-xl hover:-translate-y-2 duration-300 transition-300 shadow-sm rounded-2xl p-8">
          <div className="rounded-full w-19 h-19 flex items-center mb-6 bg-green-100 justify-center">
            <FaSeedling className="text-5xl text-green-700" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Analyse des cultures</h3>
          <p className="text-gray-600">
            Analyser vos cultures et suivez leur évolution au fil du temps. Agri-AI aide à mieux comprendre
            les besoins de vos plantationsafin d'améliorer leur suivi et leur productivité.
          </p>
        </div>
        <div className="bg-green-50 hover:-translate-y-2 duration-300 transition-all shadow-sm hover:shadow-xl rounded-2xl p-8">
          <div className="rounded-full bg-green-100 w-19 h-19 mb-6 justify-center items-center flex ">
            <FaCamera className="text-5xl text-green-700" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Détection sanitaire</h3>
          <p className="text-gray-600">
            Prenez une photo de votre plante et laissez
            l'intelligence artificielle analyser son état de santé.
            Le système peut identifier certaines maladies ou anomalies
            et fournir des recommandations pour vous aider à réagir
            rapidement.
          </p>
        </div>
        <div className="bg-green-50 rounded-2xl hover:-translate-y-2 hover:shadow-xl duration-300 transition-all shadow-sm p-8">
          <div className="rounded-full w-19 h-19 mb-6 items-center justify-center flex bg-green-100">
            <FaFileAlt className="text-4xl text-green-700" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Rapport intelligent</h3>
          <p className="text-gray-600">
            Consultez des rapports synthétiques regroupant les
            informations importantes de votre exploitation.
            Les données analysées permettent de mieux comprendre
            la situation de vos cultures et de prendre des décisions
            agricoles plus éclairées.
          </p>
        </div>
      </div>
    </section>
  );
}
export default ServicesSection;