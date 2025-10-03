import React from "react";
import { assets, contact, technical, terms } from "../assets/assets";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="-mx-4 sm:-mx-[10%] relative"
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      {/* Top gradient bar */}
      <div
        className="h-40 sm:h-44 w-full"
        style={{
          background:
            "linear-gradient(180deg, rgba(124,58,237,0.95) 0%, rgba(124,58,237,0.45) 30%, rgba(255,255,255,0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="bg-white flex">
        <div className="  max-w-7xl mx-auto  py-5 px-6 ">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Logo and description section */}
            <div className="md:col-span-1">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
                  {assets?.blockchainLogo ? (
                    <a href="#">
                      <img
                        src={assets.blockchainLogo}
                        alt="Venomee logo"
                        className="w-full h-full object-contain"
                      />
                    </a>
                  ) : (
                    <div className="w-full h-full bg-gray-200" />
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Venomee
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed max-w-sm">
                    Our analysis provides valuable insights for investors and
                    enthusiasts, guiding them through the complexities of the
                    crypto market.
                  </p>
                </div>
              </div>
            </div>
            {/* Contact & About section */}
            <div className="md:col-span-1">
              <h4 className="text-sm font- underline font-bold text-gray-900 mb-4">
                Contact & About
              </h4>
              <ul className="space-y-3 text-sm text-gray-700">
                {contact.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:underline">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Technical section */}
            <div className="md:col-span-1">
              <h4 className="text-sm  underline font-bold text-gray-900 mb-4">
                Technical
              </h4>
              <ul className="space-y-3 text-sm text-gray-700">
                {technical.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:underline">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Terms & Conditions section */}
            <div className="md:col-span-1">
              <h4 className="text-sm underline font-bold text-gray-900 mb-4">
                Terms & Conditions
              </h4>
              <ul className="space-y-3 text-sm text-gray-700">
                {terms.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:underline">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 border-t border-gray-100 pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                © {currentYear} Venomee. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <a href="#" className="hover:underline">
                  Privacy
                </a>
                <span>•</span>
                <a href="#" className="hover:underline">
                  Cookies
                </a>
                <span>•</span>
                <a href="#" className="hover:underline">
                  Help
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
