import React from "react";
import { Route, Routes } from "react-router-dom";
import Products from "./pages/Products";
import Dapps from "./pages/Dapps";
import Connect from "./pages/Connect";
import Web3 from "./pages/Web3";
import Nft from "./pages/Nft";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import Ledger from "./pages/Ledger";
import ScrollToTop from "./components/ScrollToTop";
import LedgerPage from "./components/LedgerPage";



const App = () => {
  return (
    <>
      <Navbar />
      <ScrollToTop />

      <div className="pt-24 mx-4 sm:mx-[10%] min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/dapps" element={<Dapps />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/web3" element={<Web3 />} />
          <Route path="/nft" element={<Nft />} />
          <Route path="/ledger" element={<Ledger />} />
          <Route path="/ledgerpage" element={<LedgerPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>

      </div>
    </>
  );
};

export default App;
