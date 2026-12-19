
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-brand text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-3">
              SkillAid
            </h2>

            <p className="text-gray-300 text-sm leading-6 max-w-xs">
              Discover free learning resources, develop practical skills
              and build your future.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-300">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/explore" className="hover:text-white">Explore</Link>
              <Link to="/categories" className="hover:text-white">Categories</Link>
              <Link to="/my-learning" className="hover:text-white">My Learning</Link>
            </div>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-semibold mb-4">Information</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-300">
              <Link to="/about" className="hover:text-white">About Us</Link>
              <Link to="/contact" className="hover:text-white">Contact Us</Link>
            </div>
          </div>

        </div>

        <div className="border-t border-white/20 mt-10 pt-6 text-center">
          <p className="text-sm text-gray-300">
            © 2026 SkillAid. All rights reserved.
          </p>

          <p className="text-xs text-gray-400 mt-2">
            Learn new skills. Build your future.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
