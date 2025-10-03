import React, { useState, useEffect } from "react";
import { cards } from "../assets/assets";
import { motion } from "framer-motion";

const GetStarted = () => {
  const [active, setActive] = useState(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Parent container for stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: isLargeScreen ? 0.1 : 0.3, 
      },
    },
  };

  // Each card animation 
  const cardVariants = {
    hidden: {
      opacity: 0,
      ...(isLargeScreen ? { x: -100 } : { y: -50 }),
      transition: {
        duration: 0.8,
        ease: "easeInOut",
      },
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: isLargeScreen ? 0.6 : 1.0, // slower on smaller screens
        ease: [0.25, 0.8, 0.25, 1],
      },
    },
    exit: {
      opacity: 0,
      y: 40,
      scale: 0.95,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.8, 0.25, 1],
      },
    },
  };

  return (
    <div
      className="-mx-4 sm:-mx-[10%] py-12 bg-gradient-to-b from-[#fbf7ff]/5 via-[#201227] to-[#2d183a] text-white"
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <header className="flex justify-center mb-8">
          <h2 className="inline-block w-full py-5 lg:text-xl sm:text-xs text-center rounded-full border bg-transparent border-gray-400 text-black bg-white/3">
            How To Get Started
          </h2>
        </header>

        {/* Cards Grid with stagger animation */}
        <motion.div
          className="grid grid-cols-1 mt-10 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {cards.map((card, idx) => {
            const isActive = active === card.id;
            const borderColor = "#FFFFFF";
            const borderWidth = isActive ? "3px" : "1px";
            const minHeight = isLargeScreen ? "220px" : "180px";

            return (
              <motion.div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => setActive(card.id)}
                onKeyDown={(e) => e.key === "Enter" && setActive(card.id)}
                className={`
                  relative rounded-2xl p-4 sm:p-6 backdrop-blur-sm
                  flex flex-col justify-start items-center
                  transition-transform duration-450 ease-[cubic-bezier(.2,.9,.2,1)]
                  transform-gpu
                  w-full max-w-[260px] sm:max-w-[300px] mx-auto
                  bg-gradient-to-br from-white/5 to-black/20
                  ${isActive
                    ? "-translate-y-3 scale-105"
                    : "hover:-translate-y-2 hover:scale-[1.02]"
                  }
                  ${isActive ? "shadow-[0_10px_30px_rgba(0,0,0,0.8)]" : "shadow-lg"}
                  focus:outline-none
                `}
                style={{
                  border: `${borderWidth} solid ${isActive ? borderColor : "rgba(255,255,255,0.2)"}`,
                  boxShadow: isActive
                    ? `0 12px 30px rgba(0,0,0,0.85), 0 0 30px rgba(255,255,255,0.3)`
                    : `0 6px 18px rgba(0,0,0,0.7)`,
                  transitionProperty:
                    "transform, box-shadow, border-color, border-width, background-color",
                  transitionDuration: "450ms",
                  transitionTimingFunction: "cubic-bezier(.2,.9,.2,1)",
                  minHeight,
                }}
                variants={cardVariants}
              >
                {/* Card ID */}
                <div className="w-full flex justify-center mt-2">
                  <div
                    className={`text-xl sm:text-2xl font-bold ${isActive ? "font-extrabold" : ""
                      }`}
                    style={{ color: "#FFFFFF", transition: "color 300ms ease" }}
                  >
                    {card.id}
                  </div>
                </div>

                {/* Card Title */}
                <div className="w-full mt-4 sm:mt-6 flex justify-center">
                  <h3
                    className={`text-lg sm:text-xl md:text-2xl text-center text-white ${isActive ? "font-black" : "font-extrabold"
                      }`}
                  >
                    {card.title}
                  </h3>
                </div>

                {/* Card Description */}
                <div className="flex-1 w-full flex items-start justify-center mt-3 sm:mt-4 px-2 sm:px-4">
                  <p
                    className={`text-xs sm:text-sm md:text-base text-center leading-relaxed transition-all duration-300 text-gray-200 ${isActive ? "font-bold" : ""
                      }`}
                    style={{ maxWidth: 300 }}
                  >
                    {card.desc}
                  </p>
                </div>

                <div className="w-full mt-3 sm:mt-4 flex justify-center">
                  <div
                    className={`w-12 h-1 rounded-full transition-all duration-450`}
                    style={{
                      background: isActive ? "#FFFFFF" : "transparent",
                      transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default GetStarted;