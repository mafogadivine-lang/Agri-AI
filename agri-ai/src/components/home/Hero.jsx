import farmer from "../../assets/images/farmer-tablet.jpg";
function Hero() {
    return (
        <section className="bg-green-50">
            <div className="flex mx-auto justify-between items-center py-20 px-6 max-w-7xl">
                <div className="w-1/2">
                    <h1 className="text-green-800 leading-tight text-6xl">
                        La gestion intelligente de votre exploitation agricole.
                    </h1>
                    <p className="text-lg text-gray-600 mt-6">
                        Suivez vos parcelles, recevez des alertes automatiques et
                        détectez l'état de santé de vos cultures grâce à l'intelligence
                        artificielle.
                    </p>
                    <div className="mt-8 gap-4 flex">
                        <button className="bg-green-700 text-white py-3 px-6 hover:bg-green-800 rounded-lg ">
                            Commencer
                        </button>
                        <button className="border border-green-700 text-green-700 hover:bg-green-700 px-6 py-3 rounded-lg hover:text-white transition">
                            En savoir plus
                        </button>
                    </div>
                </div>
                {/* <img src={heroImage} alt="Agriculture" /> */}
                <div className="flex justify-center w-1/2">
                    <img
                        src={farmer}
                        alt="Agriculteur utilisant une tablette"
                        className="rounded-xl shadow-lg h-[450px] object-cover"
                    />
                   
                </div>


            </div>
        </section>

    );
}


export default Hero;
