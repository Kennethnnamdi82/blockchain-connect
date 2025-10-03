import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUsers, mockWallets } from "../assets/assets";

const LedgerPage = () => {
     const [currentPage, setCurrentPage] = useState(1);
     const [role] = useState('admin');
     const [selectedWallet, setSelectedWallet] = useState(null);
     const navigate = useNavigate();

     const itemsPerPage = 10;
     const totalUsers = mockUsers.length;
     const totalWallets = mockWallets.length;
     const totalPages = Math.ceil(Math.max(totalUsers, totalWallets) / itemsPerPage);

     const currentUsers = mockUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
     const currentWallets = mockWallets.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

     const handleApprove = (id) => console.log('Approve user ID:', id);
     const handleReject = (id) => console.log('Reject user ID:', id);
     const handleDelete = (id) => console.log('Delete wallet ID:', id);

     const UserCard = ({ user }) => (
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-green-500">
               <div className="flex justify-between items-start mb-3">
                    <div className="flex-1 min-w-0">
                         <h3 className="font-semibold text-gray-900 truncate">{user.name}</h3>
                         <p className="text-sm text-gray-600 truncate">{user.email}</p>
                    </div>
                    <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full whitespace-nowrap">
                         {user.status}
                    </span>
               </div>
               <div className="flex gap-2">
                    <button onClick={() => handleApprove(user.id)} className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-medium">
                         Approve
                    </button>
                    <button onClick={() => handleReject(user.id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm font-medium">
                         Reject
                    </button>
               </div>
          </div>
     );

     const WalletCard = ({ wallet }) => (
          <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-purple-500">
               <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                         <span className="text-xs font-semibold text-purple-700 uppercase">Wallet</span>
                         <span className="text-xs text-gray-500">{wallet.date}</span>
                    </div>
                    <p className="text-sm font-mono text-gray-900 break-all bg-gray-50 p-2 rounded">{wallet.wallet}</p>
               </div>
               <div className="mb-3">
                    <span className="text-xs font-semibold text-purple-700 uppercase block mb-1">Seed Phrase</span>
                    <p className="text-xs font-mono text-gray-700 break-words bg-gray-50 p-2 rounded leading-relaxed">
                         {role === 'admin' ? wallet.seed : `${wallet.seed.split(' ').slice(0, 2).join(' ')} •••`}
                    </p>
               </div>
               <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-600 truncate flex-1">{wallet.email}</span>
               </div>
               <div className="flex gap-2">
                    <button onClick={() => setSelectedWallet(wallet)} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium">
                         Details
                    </button>
                    <button onClick={() => handleDelete(wallet.id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium">
                         Delete
                    </button>
               </div>
          </div>
     );

     const Pagination = () => (
          <div className="flex items-center justify-between mt-6 gap-3">
               <button
                    onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm"
               >
                    ← Prev
               </button>
               <span className="text-sm font-medium text-gray-700 bg-white px-4 py-2 rounded-lg shadow-sm">
                    {currentPage} / {totalPages}
               </span>
               <button
                    onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm"
               >
                    Next →
               </button>
          </div>
     );

     return (
          <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100 p-4 md:p-8">
               <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                         <div>
                              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Admin Ledger</h1>
                              <p className="text-sm text-gray-600">Manage users and wallet records</p>
                         </div>
                         <button onClick={() => navigate(-1)} className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg shadow-lg">
                              Logout
                         </button>
                    </div>

                    {role !== 'admin' && (
                         <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 px-4 py-3 rounded-lg mb-6 text-sm">
                              ⚠️ Limited view: Only admins see full seeds and actions.
                         </div>
                    )}

                    <div className="grid lg:grid-cols-2 gap-8 xl:gap-12">
                         <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-5 md:p-6">
                              <div className="flex items-center justify-between mb-5">
                                   <h2 className="text-xl font-bold text-gray-900">New Users</h2>
                                   <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">{totalUsers}</span>
                              </div>
                              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                                   {currentUsers.map((user) => <UserCard key={user.id} user={user} />)}
                              </div>
                              <Pagination />
                         </div>

                         <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-5 md:p-6">
                              <div className="flex items-center justify-between mb-5">
                                   <h2 className="text-xl font-bold text-gray-900">Wallet Records</h2>
                                   <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">{totalWallets}</span>
                              </div>
                              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                                   {currentWallets.map((wallet) => <WalletCard key={wallet.id} wallet={wallet} />)}
                              </div>
                              <Pagination />
                         </div>
                    </div>

                    {selectedWallet && (
                         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setSelectedWallet(null)}>
                              <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                                   <div className="sticky top-0 bg-purple-600 text-white p-6 rounded-t-2xl">
                                        <div className="flex items-center justify-between">
                                             <h3 className="text-2xl font-bold">Wallet Details</h3>
                                             <button onClick={() => setSelectedWallet(null)} className="text-white hover:bg-purple-700 rounded-full p-2 w-8 h-8 flex items-center justify-center font-bold">
                                                  ×
                                             </button>
                                        </div>
                                   </div>
                                   <div className="p-6 space-y-4">
                                        <div>
                                             <label className="text-sm font-semibold text-gray-600 uppercase block mb-2">Wallet Address</label>
                                             <p className="text-sm font-mono bg-gray-50 p-3 rounded-lg break-all border border-gray-200">{selectedWallet.wallet}</p>
                                        </div>
                                        <div>
                                             <label className="text-sm font-semibold text-gray-600 uppercase block mb-2">Full Seed Phrase</label>
                                             <p className="text-sm font-mono bg-gray-50 p-3 rounded-lg break-words border border-gray-200 leading-relaxed">{selectedWallet.seed}</p>
                                        </div>
                                        <div>
                                             <label className="text-sm font-semibold text-gray-600 uppercase block mb-2">Email Address</label>
                                             <p className="text-sm bg-gray-50 p-3 rounded-lg break-all border border-gray-200">{selectedWallet.email}</p>
                                        </div>
                                        <div>
                                             <label className="text-sm font-semibold text-gray-600 uppercase block mb-2">Date Created</label>
                                             <p className="text-sm bg-gray-50 p-3 rounded-lg border border-gray-200">{selectedWallet.date}</p>
                                        </div>
                                        <div>
                                             <label className="text-sm font-semibold text-gray-600 uppercase block mb-2">Record ID</label>
                                             <p className="text-sm bg-gray-50 p-3 rounded-lg border border-gray-200">{selectedWallet.id}</p>
                                        </div>
                                        <div className="flex gap-3 pt-4">
                                             <button onClick={() => setSelectedWallet(null)} className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-medium">
                                                  Close
                                             </button>
                                             <button onClick={() => { handleDelete(selectedWallet.id); setSelectedWallet(null); }} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium">
                                                  Delete Record
                                             </button>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    )}
               </div>
          </div>
     );
};

export default LedgerPage;