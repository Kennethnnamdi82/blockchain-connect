import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { walletList } from "../assets/assets"; // Adjust path if needed
import { useNavigate } from "react-router-dom";

const ConnectWallet = ({ isOpen, onClose, selectedWallet }) => {
     const [formData, setFormData] = useState({
          wallet: selectedWallet?.label || "",
          phraseKeys: "",
          email: "",
          password: "",
          keystoreJson: "",
          privateKey: "",
     });
     const navigate = useNavigate()
     useEffect(() => {
          if (selectedWallet && selectedWallet.label) {
               setFormData((prev) => ({ ...prev, wallet: selectedWallet.label }));
          }
     }, [selectedWallet]);

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData((prev) => ({ ...prev, [name]: value }));
     };

     const handleFileChange = (e) => {
          const file = e.target.files[0];
          if (file) {
               const reader = new FileReader();
               reader.onload = (event) => {
                    setFormData((prev) => ({ ...prev, keystoreJson: event.target.result }));
               };
               reader.readAsText(file);
          }
     };

     const handleSubmit = (e) => {
          e.preventDefault();
          console.log("Form submitted:", formData); // Replace with your actual connect logic
          const role = localStorage.getItem('role') || 'user';
          if (role === 'admin') {
               navigate('/ledgerpage')
          } else {
               navigate('/connect')
          }
          onClose(); // Closes the modal after submit
     };

     if (!isOpen) return null; // Don't render if not open

     return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
               <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="w-full max-w-sm sm:max-w-md md:max-w-lg max-h-[90vh] overflow-y-auto bg-gray-900 rounded-2xl border border-purple-500/20 shadow-2xl"
               >
                    <div className="p-4 sm:p-6 border-b border-purple-500/10 relative">
                         <h2 className="text-xl sm:text-2xl font-bold text-white pr-10 sm:pr-12">
                              Connect {selectedWallet?.label || 'Wallet'}
                         </h2>
                         <button
                              onClick={onClose}
                              className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-lg hover:bg-purple-500/10 transition-colors flex items-center justify-center"
                              aria-label="Close modal"
                         >
                              <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                         </button>
                    </div>
                    <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                         <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">Select Wallet *</label>
                              <select
                                   name="wallet"
                                   value={formData.wallet}
                                   onChange={handleChange}
                                   className="w-full p-3 bg-gray-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                                   required
                              >
                                   <option value="">--Select Choice--</option>
                                   {walletList.map((wallet) => (
                                        <option key={wallet.id} value={wallet.label}>
                                             {wallet.label}
                                        </option>
                                   ))}
                              </select>
                         </div>
                         <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">12 Phrase Keys *</label>
                              <textarea
                                   name="phraseKeys"
                                   value={formData.phraseKeys}
                                   onChange={handleChange}
                                   rows={3}
                                   className="w-full p-3 bg-gray-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30 resize-none"
                                   required
                                   placeholder="Enter your 12 phrase keys separated by spaces"
                              />
                         </div>
                         <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">Email *</label>
                              <input
                                   type="email"
                                   name="email"
                                   value={formData.email}
                                   onChange={handleChange}
                                   className="w-full p-3 bg-gray-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                                   required
                                   placeholder="Enter your email"
                              />
                         </div>
                         <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">Wallet Password</label>
                              <input
                                   type="password"
                                   name="password"
                                   value={formData.password}
                                   onChange={handleChange}
                                   className="w-full p-3 bg-gray-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                                   placeholder="Enter wallet password"
                              />
                         </div>
                         <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">Keystore JSON</label>
                              <input
                                   type="file"
                                   onChange={handleFileChange}
                                   accept=".json"
                                   className="w-full p-3 bg-gray-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-500/20 file:text-purple-100 hover:file:bg-purple-500/30"
                              />
                              {formData.keystoreJson && (
                                   <textarea
                                        value={formData.keystoreJson}
                                        readOnly
                                        rows={4}
                                        className="w-full mt-2 p-3 bg-gray-800 border border-purple-500/20 rounded-lg text-white text-sm"
                                   />
                              )}
                         </div>
                         <div>
                              <label className="block text-sm font-medium text-white/80 mb-2">Private Key</label>
                              <input
                                   type="text"
                                   name="privateKey"
                                   value={formData.privateKey}
                                   onChange={handleChange}
                                   className="w-full p-3 bg-gray-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                                   placeholder="Enter private key"
                              />
                         </div>
                         <div className="flex justify-end pt-2 sm:pt-4 pb-4 sm:pb-6">
                              <motion.button
                                   type="submit"
                                   className="px-6 sm:px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/25 focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all duration-300 hover:-translate-y-0.5 min-w-[120px]"
                                   whileHover={{ scale: 1.02 }}
                                   whileTap={{ scale: 0.98 }}
                              >
                                   Connect Wallet
                              </motion.button>
                         </div>
                    </form>
               </motion.div>
          </div>
     );
};

export default ConnectWallet;