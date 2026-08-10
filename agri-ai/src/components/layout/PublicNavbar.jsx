import { Link } from "react-router-dom";
function Navbar() {
    return (
        <nav className="bg-green-700 shadow-md text-white">
            <div className="flex justify-between mx-auto px-6 py-4 items-center max-w-7xl">
                <h1 className="text-2xl font-bold">Agri-AI</h1>
                <ul className="flex gap-8 font-medium">
                    <li><Link to="/" className="hover:text-green-200 transition">Accueil</Link></li>
                    <li><Link to="/a-propos" className="hover:text-green-200 transition">Apropos</Link></li>
                    <li><Link to="/Services" className="hover:text-green-200 transition">Services</Link></li>
                    <li><Link to="/Contact" className="hover:text-green-200 transition">Contact</Link></li>
                    <li className="ml-4 ">
                        <Link
                            to="/dashboard"
                            className="bg-white text-green-700 px-4 py-2 rounded-lg hover:bg-green-100 transition"
                        >
                            Accéder à l'app
                        </Link>
                    </li>
                </ul>

            </div>

        </nav>
    );
}
export default Navbar;