import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaExchangeAlt, FaPlusCircle, FaBolt, FaShieldAlt, FaWallet } from "react-icons/fa";
import { topCards, bottomCards } from "../assets/assets";

const Card = ({
  title,
  subtitle,
  icon: Icon,
  index = 0,
  large = false,
  highlight = false,
  className = "",
  variants,
}) => {
  return (
    <motion.article
      variants={variants}
      className={`relative group rounded-2xl p-6 sm:p-8 border bg-gradient-to-br from-black/20 to-white/3 border-white/6 backdrop-blur-sm
        ${large ? "min-h-[200px]" : "min-h-[140px]"}
        ${highlight ? "ring-2 ring-purple-500/30" : ""}
        hover:translate-y-[-4px] hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(7,6,23,0.6)] hover:ring-2 hover:ring-white/20 ${className}`}
    >
      <div className="h-full flex flex-col justify-start">
        {Icon && (
          <div className="mb-4 flex justify-center sm:justify-start">
            <Icon className="text-3xl sm:text-4xl text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
          </div>
        )}
        <h3 className="text-white text-lg sm:text-xl font-semibold mb-2 text-center sm:text-left">
          {title}
        </h3>
        <p className="text-sm text-white/60 leading-relaxed text-center sm:text-left">{subtitle}</p>

        <div
          aria-hidden
          className="pointer-events-none absolute right-6 bottom-6 w-20 h-12 opacity-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 60%)",
          }}
        />
      </div>

      {highlight && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-purple-500/40" />
      )}
    </motion.article>
  );
};

const Opportunity = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.3 });

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.2,
        staggerDirection: -1,
        duration: 1.5,
      },
    },
  };

  const bottomContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.6,
        staggerChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.2,
        staggerDirection: -1,
        duration: 1.5,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: isLargeScreen ? -100 : 0,
      y: isLargeScreen ? 0 : -80,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.0,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 1.2,
        ease: [0.36, 0, 0.66, -0.56],
      },
    },
  };

  const enhancedTopCards = topCards.map((card, index) => ({
    ...card,
    icon: [FaExchangeAlt, FaPlusCircle, FaBolt][index],
  }));

  const enhancedBottomCards = bottomCards.map((card, index) => ({
    ...card,
    icon: [FaShieldAlt, FaWallet][index],
  }));

  return (
    <section
      className="-mx-4 sm:-mx-[10%] py-20 bg-gradient-to-b from-[#fbf7ff]/5 via-[#201227] to-[#2d183a]"
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-10">
          <span className="inline-block w-full py-5 lg:text-xl bg-transparent  sm:text-xs  rounded-full border border-gray-400
           text-black bg-white/3">
            Opportunity
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Discover your upcoming <br className="hidden lg:block" />{" "}
            cryptocurrency investment chance.
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/60">
            Join us on an extensive exploration as we explore the complex and
            dynamic world of cryptocurrency
          </p>
        </header>

        <div className="flex flex-col gap-6 md:gap-8" ref={ref}>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "exit"}
          >
            {enhancedTopCards.map((card, index) => (
              <Card
                key={card.title}
                title={card.title}
                subtitle={card.subtitle}
                icon={card.icon}
                index={index}
                large={false}
                highlight={false}
                variants={cardVariants}
              />
            ))}
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
            variants={bottomContainerVariants}
            initial="hidden"
            animate={inView ? "visible" : "exit"}
          >
            {enhancedBottomCards.map((card, index) => (
              <Card
                key={card.title}
                title={card.title}
                subtitle={card.subtitle}
                icon={card.icon}
                index={3 + index}
                large={true}
                highlight={card.highlight}
                variants={cardVariants}
                className={
                  index === 0 ? "col-span-1 md:col-span-2" : "col-span-1"
                }
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Opportunity;