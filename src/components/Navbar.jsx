import { NavbarData } from "../data/Navbar";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full h-[55px] flex justify-between items-center px-6 bg-gray-800 shadow-md">
      {/* Brand / Title */}
      <h1 className="text-white text-2xl font-bold tracking-wide">
        Notes<span className="text-blue-500">Vault</span>
      </h1>

      {/* Navbar Links */}
      <div className="flex gap-x-6">
        {NavbarData.map((link, idx) => (
          <NavLink
            key={idx}
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? "text-blue-500 font-semibold text-lg"
                : "text-white font-medium text-lg hover:text-gray-300"
            }
          >
            {link.title}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
