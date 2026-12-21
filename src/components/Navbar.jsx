
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Categories", path: "/categories" },
    { name: "My Learning", path: "/my-learning" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-brand text-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="text-2xl font-bold">
          SkillAid
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(function (link) {
            return (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-teal-300 transition-colors"
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden"
          onClick={function () {
            setMenuOpen(!menuOpen);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4">
          {links.map(function (link) {
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={function () {
                  setMenuOpen(false);
                }}
                className="hover:text-teal-300 transition-colors"
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
