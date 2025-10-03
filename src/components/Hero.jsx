import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { statistics } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const InputRow = ({
  labelLeft,
  placeholderLeft = "",
  symbolLeft,
  placeholderRight = "",
  symbolRight,
}) => (
  <div className="flex flex-col sm:flex-row gap-4">
    <div className="flex-1">
      <label className="text-xs text-white/70 block mb-2">{labelLeft}</label>
      <div className="flex items-center bg-white/5 rounded-lg px-4 py-3 backdrop-blur-sm border border-white/5">
        {symbolLeft && (
          <span className="text-sm mr-3 text-white/90">{symbolLeft}</span>
        )}
        <input
          className="bg-transparent outline-none w-full text-white placeholder:text-white/50"
          placeholder={placeholderLeft}
        />
      </div>
    </div>

    <div className="flex-1">
      <label className="text-xs text-white/70 block mb-2">You get</label>
      <div className="flex items-center bg-white/5 rounded-lg px-4 py-3 backdrop-blur-sm border border-white/5">
        {symbolRight && (
          <span className="text-sm mr-3 text-white/90">{symbolRight}</span>
        )}
        <input
          className="bg-transparent outline-none w-full text-white placeholder:text-white/50"
          placeholder={placeholderRight}
        />
      </div>
    </div>
  </div>
);

const Hero = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-20% 0px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const leftItemVariants = {
    hidden: {
      opacity: 0,
      x: isMobile ? -50 : -200,
      y: isMobile ? -100 : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      y: -5,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      className="-mx-4 sm:-mx-[10%] min-h-screen bg-gradient-to-b from-[#0b0711] via-[#20183a] to-[#5b2bd6] py-16 "
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div ref={containerRef} className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            className="text-white"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h1
              variants={leftItemVariants}
              className="mt-8 text-xl sm:text-6xl lg:text-5xl font-extrabold leading-tight"
            >
              Backup Strong, Encrypt Smart, <br /> Secure Forever
            </motion.h1>

            <motion.p
              variants={leftItemVariants}
              className="mt-6 text-white/70 max-w-xl text-sm sm:text-lg"
            >
              Discover the power of blockchain technology, the backbone of
              cryptocurrency, and how it drives transparency, security and
              efficiency across industries.
            </motion.p>

            <motion.div variants={leftItemVariants}>
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                onClick={() => {
                  navigate("/connect");
                  window.scrollTo(0, 0);
                }}
                className="w-full  sm:w-auto bg-purple-800 text-white px-4 py-4 sm:px-6 md:px-8 lg:px-10 rounded-md
                           text-sm sm:text-base font-medium
                           transition transform duration-300 ease-out
                           hover:bg-purple-600 hover:shadow-lg hover:-translate-y-1
                           active:scale-95 focus:outline-none mt-4 sm:mt-10 mr-0 sm:mr-6"
              >
                Connect
              </motion.button>

              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                onClick={() => {
                  navigate("/ledger");
                  window.scrollTo(0, 0);
                }}
                className="w-full sm:w-auto bg-blue-900 text-white px-4 py-3 sm:px-6 md:px-8 lg:px-10 rounded-md
                           text-sm sm:text-base font-medium
                           transition transform duration-300 ease-out
                           hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1
                           active:scale-95 focus:outline-none mt-4 sm:mt-10"
              >
                Access Ledger
              </motion.button>
            </motion.div>

            <motion.div
              className="mt-12 flex flex-wrap gap-8 sm:gap-12"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {statistics.map((stat, index) => (
                <motion.div
                  key={stat.value}
                  className="min-w-[120px]"
                  variants={statVariants}
                  custom={index}
                >
                  <motion.p
                    className="text-2xl sm:text-4xl font-bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-sm text-white/70 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT: Glass card */}
          <div className="w-full">
            <motion.div
              className="mx-auto max-w-md bg-white/6 backdrop-blur-md border border-white/6 rounded-2xl p-6 sm:p-8 shadow-2xl"
              initial={{
                opacity: 0,
                x: isMobile ? 0 : 200, // From right for balance
                y: isMobile ? -200 : 0,
                scale: 0.8,
              }}
              animate={isInView ? {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              } : {
                opacity: 0.3,
                x: isMobile ? 0 : 100,
                y: isMobile ? 100 : 0,
                scale: 0.95,
              }}
              whileHover={{
                scale: 1.02,
                rotateY: 5,
                transition: { duration: 0.3 },
              }}
              transition={{
                duration: 1.2,
                ease: "easeInOut",
              }}
            >
              <motion.button onClick={() => {
                navigate("/connect");
                window.scrollTo(0, 0);
              }}
                className="text-white text-lg font-semibold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Buy Cryptocurrency
              </motion.button>

              <form className="space-y-4">
                <InputRow
                  labelLeft="You pay"
                  placeholderLeft="300"
                  symbolLeft="$"
                  placeholderRight="USD"
                />

                <div>
                  <label className="text-xs text-white/70 block mb-2">
                    You get
                  </label>
                  <div className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="text-white/90">0,0069</div>
                    </div>

                    <select className="bg-transparent text-white outline-none">
                      <option className="text-black">BTC</option>
                      <option className="text-black">ETH</option>
                    </select>
                  </div>
                </div>

                <div className="bg-white/4 rounded-md p-3 text-center text-sm text-white/70">
                  The price will be recalculated in{" "}
                  <strong className="text-white">24:32</strong>
                </div>

                <div className="text-center">
                  <a
                    className="text-xs text-white/60 hover:underline"
                    href="#terms"
                  >
                    Terms and Conditions
                  </a>
                </div>

                <motion.button
                  variants={buttonVariants}
                  whileHover="hover"
                  onClick={() => {
                    navigate("/connect");
                    window.scrollTo(0, 0);
                  }}
                  className=" ml-20 sm:w-auto width bg-white text-black px-4 py-4 sm:px-6 md:px-8 lg:px-10 rounded-md
                           text-sm sm:text-base font-medium
                           transition transform duration-300 ease-out
                           hover:bg-purple-600 hover:shadow-lg hover:-translate-y-1
                           active:scale-95 focus:outline-none mt-4 sm:mt-10 mr-0 sm:mr-6"
                >
                  Buy Crypto instantly
                </motion.button>

              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;