import Hero from "../components/home/Hero";
import Whychoose from "../components/home/Whychoose" ;
import ServicesSections from "../components/home/ServicesSection";
import Fonctionnement from "../components/home/Fonctionnement";
import CallToAction from "../components/home/CallToAction";
import Footer from "../components/layout/Footer";

function Accueil(){
    return(
        <>
        <Hero/>
        <Whychoose/>
        <ServicesSections/>
        <Fonctionnement/>
        <CallToAction/>
        <Footer/>
        </>
    );
}
export default Accueil;