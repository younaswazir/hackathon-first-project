import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { CartContext } from "../../../context/CartContext";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useContext(CartContext);

  return (
    <header className="w-full px-6 md:px-[100px] py-4 shadow-md sticky top-0 bg-black text-white z-40">
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <div className="logo text-xl font-bold tracking-wide">SUPER SHOP</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-[30px] text-sm font-medium">
          <NavLink to="/" className="hover:text-red-400 transition">
            <li>HOME</li>
          </NavLink>

          {/* CART with Badge */}
          <li className="relative list-none">
            <NavLink
              to="/cart"
              className="hover:text-red-400 transition relative inline-block"
            >
              CART
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cart.length}
                </span>
              )}
            </NavLink>
          </li>

          <NavLink to="/checkout" className="hover:text-red-400 transition">
            <li>CHECKOUT</li>
          </NavLink>
        </ul>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} size="lg" />
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <ul className="flex flex-col items-center gap-6 mt-4 pb-6 bg-black border-t border-gray-700 md:hidden text-base font-medium">
          <NavLink
            to="/"
            className="hover:text-red-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            <li>HOME</li>
          </NavLink>

          {/* Mobile CART with Badge */}
          <li className="relative list-none">
            <NavLink
              to="/cart"
              className="hover:text-red-400 transition relative inline-block"
              onClick={() => setMenuOpen(false)}
            >
              CART
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </NavLink>
          </li>

          <NavLink
            to="/checkout"
            className="hover:text-red-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            <li>CHECKOUT</li>
          </NavLink>
        </ul>
      )}
    </header>
  );
};

export default Header;
