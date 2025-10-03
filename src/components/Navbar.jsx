import React, { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ease-out
     border-b-4 ${isActive
      ? "bg-purple-700 border-purple-400"
      : "bg-transparent border-transparent hover:bg-purple-600 hover:border-purple-300"
    }
     text-white`;

  const mobileLinkClass = ({ isActive }) =>
    `block w-full text-left py-3 px-4 text-lg font-medium rounded-lg transition-all duration-300 ease-out
     ${isActive
      ? "bg-purple-700 text-white shadow-lg scale-105"
      : "text-gray-300 hover:bg-purple-800 hover:text-white hover:scale-105"
    }`;

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-50 text-sm py-2 border-b border-b-gray-400 bg-gradient-to-r from-indigo-950 to-purple-950 text-white shadow-lg">
        <nav className="h-20">
          <div className="flex justify-between items-center md:gap-20 lg:gap-32 mx-4 sm:mx-[5%]">
            <img
              onClick={() => {
                navigate("/");
                setIsOpen(false);
              }}
              className="w-20 h-20 cursor-pointer"
              src={assets.weblogo}
              alt="company-logo"
            />
            <ul className="hidden md:flex flex-1 items-center gap-10 font-medium justify-center">
              <NavLink to="/" className={linkClass}>
                <li className="py-1">HOME</li>
              </NavLink>
              <NavLink to="/products" className={linkClass}>
                <li className="py-1">PRODUCTS</li>
              </NavLink>
              <NavLink to="/nft" className={linkClass}>
                <li className="py-1">NFT</li>
              </NavLink>
              <NavLink to="/dapps" className={linkClass}>
                <li className="py-1">DAPPS</li>
              </NavLink>
              <NavLink to="/web3" className={linkClass}>
                <li className="py-1">WEB3</li>
              </NavLink>
            </ul>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-2xl text-white hover:text-purple-300 transition-colors duration-300"
              >
                {isOpen ? <HiX /> : <HiMenu />}
              </button>
              <div className="hidden md:block">
                <button
                  onClick={() => {
                    navigate("/connect");
                    window.scrollTo(0, 0);
                  }}
                  className="w-full sm:w-auto bg-purple-800 text-white px-4 py-2 sm:px-6 sm:py-2 md:px-8 md:py-3 lg:px-12 rounded-md
                             text-sm sm:text-base md:text-base
                            transition-transform duration-300 ease-out
                             hover:bg-purple-600 hover:shadow-lg hover:-translate-y-0.5
                             active:scale-95 active:bg-purple-900 focus:outline-none"
                >
                  Connect
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-20 left-0 bottom-0 w-80 z-50 bg-gradient-to-b from-indigo-950 via-purple-950 to-indigo-950 
                    shadow-2xl transform transition-transform duration-500 ease-out md:hidden
                    ${isOpen ? "translate-x-0" : "-translate-x-full"} overflow-y-auto`}
      >
        <ul className="flex flex-col gap-2 p-6 pt-8">
          <NavLink to="/" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
            <li>HOME</li>
          </NavLink>
          <NavLink to="/products" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
            <li>PRODUCTS</li>
          </NavLink>
          <NavLink to="/nft" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
            <li>NFT</li>
          </NavLink>
          <NavLink to="/dapps" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
            <li>DAPPS</li>
          </NavLink>
          <NavLink to="/web3" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
            <li>WEB3</li>
          </NavLink>
          <NavLink to="/connect" className={mobileLinkClass} onClick={() => setIsOpen(false)}>
            <li>CONNECT</li>
          </NavLink>
        </ul>
      </div>
    </>
  );
};

export default Navbar;