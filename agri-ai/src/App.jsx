import { BrowserRouter,Routes,Route } from "react-router-dom";
import Navbar from "./components/layout/PublicNavbar";
import Accueil from"./pages/Accueil";
import ServicesSection from "./components/home/ServicesSection";
import Apropos from "./pages/Apropos";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Footer from "./components/layout/Footer";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import Dashboard from "./pages/Dashboard";





function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/services" element={<Services />} />
        <Route path="/a-propos" element={<Apropos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />}/>
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;