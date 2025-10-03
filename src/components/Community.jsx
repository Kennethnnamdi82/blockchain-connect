import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { rightCards, assets } from "../assets/assets";

const Community = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.3 });
  const neonShadow = "rgba(124, 58, 237, 0.14)";

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleCardInteraction = (e, cardId) => {
    if (e.type === "click" || e.key === "Enter") setActiveCard(cardId);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: isLargeScreen ? 0.15 : 0.25,
      },
    },
  };

  const rightContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.4,
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: isLargeScreen ? -120 : 0,
      y: isLargeScreen ? 0 : -120,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: isLargeScreen ? 1.2 : 1.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.98,
      transition: {
        duration: 1.0,
        ease: [0.36, 0, 0.66, -0.56],
      },
    },
  };

  return (
    <section
      className="-mx-4 sm:-mx-[10%] py-20 bg-gradient-to-b from-[#fbf7ff]/5 via-[#201227] to-[#2d183a] text-white"
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <header className="text-center mb-10">
          <span className="inline-block w-full py-5 lg:text-xl   sm:text-xs   rounded-full border bg-transparent border-gray-400 text-black bg-white/3">
            Community
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            We've navigated various paths
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/60">
            Venomee has been innovating since 2020, and remains a trusted guide
            in the crypto space.
          </p>
        </header>

        {/* Card Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          animate={inView ? "visible" : "exit"}
        >
          {/* Left Promotional Card */}
          <motion.div
            role="button"
            tabIndex={0}
            onClick={(e) => handleCardInteraction(e, "left")}
            onKeyDown={(e) => handleCardInteraction(e, "left")}
            className="relative rounded-2xl overflow-hidden p-10 min-h-[440px] bg-black/35 ring-1 ring-white/6 transition-transform duration-400 ease-[cubic-bezier(.2,.9,.2,1)] focus:outline-none cursor-pointer backdrop-blur-sm"
            variants={cardVariants}
            whileHover={{ scale: 1.02, rotate: 0.5 }}
            whileTap={{ scale: 0.98 }}
            style={{
              boxShadow:
                activeCard === "left"
                  ? `0 30px 70px ${neonShadow}, 0 0 40px rgba(124, 58, 237, 0.2)`
                  : "0 8px 30px rgba(0, 0, 0, 0.55)",
            }}
            animate={activeCard === "left" ? { scale: 1.01, y: -8 } : {}}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 82%, rgba(124, 58, 237, 0.28) 0%, rgba(99, 102, 241, 0.08) 16%, rgba(255, 255, 255, 0) 48%)",
                mixBlendMode: "screen",
              }}
              animate={activeCard === "left" ? { opacity: 0.8, scale: 1.05 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            />

            <div className="relative h-full flex flex-col justify-between">
              <div className="pt-6">
                <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                  Become a member of a global community
                </h3>
                <p className="text-white/70 max-w-lg leading-relaxed">
                  More than six million crypto enthusiasts around the world have
                  accessed our award-winning ecosystem.
                </p>
              </div>

              <div className="mb-6">
                <motion.button
                  className={`inline-flex items-center justify-center rounded-md px-6 py-3 text-white transition-transform duration-300 hover:-translate-y-1 active:scale-95
                    ${activeCard === "left"
                      ? "bg-gradient-to-r from-purple-600 to-indigo-500 shadow-[0_8px_30px_rgba(124,58,237,0.18)]"
                      : "bg-purple-600/90 hover:bg-purple-700"}
                  `}
                  style={{ border: "none" }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join Now
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right Card Stack */}
          <motion.div className="flex flex-col gap-6" variants={rightContainerVariants}>
            {rightCards.map((card, index) => {
              const isActive = activeCard === card.id;
              return (
                <motion.article
                  key={card.id}
                  role="button"
                  tabIndex={0}
                  onClick={(e) => handleCardInteraction(e, card.id)}
                  onKeyDown={(e) => handleCardInteraction(e, card.id)}
                  className="relative rounded-2xl p-6 sm:p-8 bg-black/28 ring-1 ring-white/6 transition-all duration-380 ease-[cubic-bezier(.2,.9,.2,1)] cursor-pointer backdrop-blur-sm"
                  variants={cardVariants}
                  whileHover={{ scale: 1.02, rotate: -0.5 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    minHeight: index === 0 ? 170 : 200,
                    boxShadow: isActive
                      ? `0 20px 50px ${neonShadow}, 0 0 30px rgba(124, 58, 237, 0.15)`
                      : "0 6px 22px rgba(0, 0, 0, 0.45)",
                  }}
                  animate={isActive ? { scale: 1.01, y: -6 } : {}}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <div className="absolute -top-3 right-4">
                    <div className="text-xs px-3 py-1 rounded-full bg-white/6 border border-white/6 text-white/70">
                      {index === 0 ? "Security" : "Reach"}
                    </div>
                  </div>

                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-semibold mb-2">
                        {card.title}
                      </h4>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {card.body}
                      </p>
                    </div>

                    {card.id === "bottom" && (
                      <div className="mt-4 w-full h-28 sm:h-32 rounded-md overflow-hidden border border-white/6 relative">
                        <motion.img
                          src={assets.map}
                          alt="global availability map"
                          className="w-full h-full object-cover object-center opacity-95"
                          initial={{ opacity: 0.8 }}
                          whileHover={{ opacity: 1, scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 rounded-md pointer-events-none"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.12))",
                          }}
                        />
                      </div>
                    )}
                  </div>
                  <motion.div
                    aria-hidden="true"
                    className="absolute left-1/2 bottom-4 -translate-x-1/2 w-14 h-1 rounded-full"
                    style={{
                      background: isActive
                        ? "linear-gradient(90deg, #7c3aed, #6366f1)"
                        : "transparent",
                      boxShadow: isActive
                        ? `0 6px 20px ${neonShadow}`
                        : undefined,
                    }}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    transition={{ duration: 0.36, ease: "easeOut" }}
                  />
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Community;