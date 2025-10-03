import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { assets, walletList } from "../assets/assets";
import ConnectWallet from "./ConnectWallet"; // Import the modal here

const WalletItem = React.memo(({ wallet, active, setActive, variants, onWalletSelect }) => {
     const isActive = active === wallet.id;

     const handleClick = useCallback(() => {
          setActive(wallet.id);
          onWalletSelect(wallet); // This triggers the modal!
     }, [setActive, wallet.id, onWalletSelect]);

     const handleKeyDown = useCallback((e) => {
          if (e.key === "Enter") {
               setActive(wallet.id);
               onWalletSelect(wallet);
          }
     }, [setActive, wallet.id, onWalletSelect]);

     return (
          <motion.article
               role="button"
               tabIndex={0}
               aria-label={`Connect to ${wallet.label} wallet`}
               onClick={handleClick}
               onKeyDown={handleKeyDown}
               variants={variants}
               className={`flex items-center gap-4 sm:gap-6 p-3 sm:p-4 md:p-5 rounded-xl cursor-pointer backdrop-blur-sm border border-white/10 transition-all duration-500 ease-[cubic-bezier(.2,.9,.2,1)] ${isActive
                    ? "scale-[1.01] shadow-[0_25px_50px_rgba(124,58,237,0.2)] ring-2 ring-purple-500/30"
                    : "hover:-translate-y-1 hover:shadow-xl hover:ring-1 hover:ring-white/20"
                    }`}
               style={{
                    background: isActive
                         ? "linear-gradient(135deg, #9333ea, #a855f7, #c084fc)"
                         : "linear-gradient(135deg, #7c3aed, #6d28d9)",
               }}
               whileHover={{ y: -4, scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
               <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg bg-white/10 flex-shrink-0 border border-white/20">
                    {wallet.img ? (
                         <img
                              src={wallet.img}
                              alt={`${wallet.label} icon`}
                              className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
                         />
                    ) : (
                         <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/30 rounded-md" />
                    )}
               </div>
               <div className="flex-1">
                    <div className="text-sm sm:text-base md:text-lg font-bold leading-none text-white/95">
                         {wallet.label}
                    </div>
               </div>
               <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                    {isActive ? (
                         <motion.span
                              className="inline-block w-3 h-3 rounded-full bg-white shadow-lg"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.6, repeat: Infinity }}
                         />
                    ) : (
                         <motion.svg
                              className="w-4 h-4 sm:w-5 sm:h-5 text-white/70"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              whileHover={{ rotate: 180, scale: 1.1 }}
                              transition={{ duration: 0.3 }}
                         >
                              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                         </motion.svg>
                    )}
               </div>
          </motion.article>
     );
});

const useIsLargeScreen = () => {
     const [isLargeScreen, setIsLargeScreen] = useState(false);

     useEffect(() => {
          const checkScreenSize = () => {
               setIsLargeScreen(window.innerWidth >= 1024);
          };
          checkScreenSize();
          window.addEventListener("resize", checkScreenSize);
          return () => window.removeEventListener("resize", checkScreenSize);
     }, []);

     return isLargeScreen;
};

const Wallet = () => {
     const [active, setActive] = useState(null);
     const [selectedWallet, setSelectedWallet] = useState(null);
     const [isModalOpen, setIsModalOpen] = useState(false);
     const isLargeScreen = useIsLargeScreen();

     const handleWalletSelect = useCallback((wallet) => {
          setSelectedWallet(wallet);
          setIsModalOpen(true); // Opens the modal here!
     }, []);

     const handleCloseModal = useCallback(() => {
          setIsModalOpen(false);
          setActive(null);
     }, []);

     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: {
                    staggerChildren: 0.1,
               },
          },
     };

     const cardVariants = {
          hidden: {
               opacity: 0,
               x: isLargeScreen ? -150 : 0,
               y: isLargeScreen ? 0 : 80,
               scale: 0.9,
          },
          visible: {
               opacity: 1,
               x: 0,
               y: 0,
               scale: 1,
               transition: {
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
               },
          },
     };

     return (
          <>
               {/* Main Wallet UI */}
               <section className="min-h-[70vh] sm:min-h-screen bg-[#111111] text-white py-6 sm:py-12 px-4 sm:px-6 relative" style={{ width: "100vw", marginLeft: "calc(-50vw + 50%)", marginRight: "calc(-50vw + 50%)" }}>
                    <div className="max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto">
                         <header className="mb-6 sm:mb-8 text-center">
                              <h1 className="text-2xl sm:text-3xl font-extrabold">Connect a wallet</h1>
                              <motion.img
                                   src={assets.walletweb}
                                   alt="Wallet connection illustration"
                                   className="mt-5 mx-auto max-w-xs"
                                   initial={{ opacity: 0, y: 20 }}
                                   animate={{ opacity: 1, y: 0 }}
                                   transition={{ duration: 0.8, delay: 0.3 }}
                              />
                              <p className="mt-5 text-lg text-white/60">Choose your preferred wallet to connect</p>
                         </header>
                         <main className="sm:mt-10">
                              <motion.div
                                   className="space-y-3 sm:space-y-4 md:space-y-6"
                                   variants={containerVariants}
                                   initial="hidden"
                                   animate="visible"
                              >
                                   {walletList.map((wallet) => (
                                        <WalletItem
                                             key={wallet.id}
                                             wallet={wallet}
                                             active={active}
                                             setActive={setActive}
                                             variants={cardVariants}
                                             onWalletSelect={handleWalletSelect}
                                        />
                                   ))}
                              </motion.div>
                         </main>
                    </div>
               </section>
               {/* Modal is "mounted" here—shows when isModalOpen is true */}
               <ConnectWallet
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    selectedWallet={selectedWallet}
               />
          </>
     );
};

export default Wallet;