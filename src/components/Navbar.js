import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white/70 backdrop-blur-md shadow sticky top-0 z-50">
      <h1 className="text-xl font-bold text-blue-500">Nanditha</h1>

      <div className="space-x-6 font-medium">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;