import { Link } from "react-router";

export function Header() {
  return (
    <header className="bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.1)] sticky top-0 z-[1000] backdrop-blur-[10px] transition-all duration-300">
      <nav className="max-w-[1200px] mx-auto px-5 flex justify-between items-center py-4">
        <div className="text-2xl font-bold text-[#667eea] transition-colors duration-300">
          <Link to="/" className="no-underline text-inherit">
            Portfolio
          </Link>
        </div>
        <ul className="flex list-none gap-8 items-center flex-wrap">
          <li>
            <Link
              to="/about"
              className="no-underline text-gray-800 font-medium transition-colors duration-300 hover:text-[#667eea]"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className="no-underline text-gray-800 font-medium transition-colors duration-300 hover:text-[#667eea]"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="no-underline text-gray-800 font-medium transition-colors duration-300 hover:text-[#667eea]"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

