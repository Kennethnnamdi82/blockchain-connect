import blockchain2 from "./blockchain2.jpeg";
import blockchain3 from "./blockchain3.jpeg";
import blockchain4 from "./blockchain4.jpeg";
import blockchainLogo from "./blockchainLogo.jpeg";
import map from "./map.jpeg";
import Alice from "./Alice.png";
import Anchor from "./Anchor.png";
import Argent from "./Argent.png";
import Authereum from "./Authereum.png";
import Bitpay from "./Bitpay.jpeg";
import bsc from "./bsc.png";
import coin98 from "./coin98.png";
import coinbase from "./coinbase.png";
import coolwallet from "./coolwallet.png";
import eidoo from "./Eidoo.png";
import Gridplus from "./Gridplus.png";
import Huobi from "./Huobi.jpeg";
import LedgerLive from "./LedgerLive.png";
import Loopringwallet from "./Loopringwallet.jpeg";
import Mathwallet from "./Mathwallet.png";
import onto from "./Onto.png";
import pillar from "./pillar.png";
import TokenPocket from "./TokenPocket.jpeg";
import Trustvault from "./Trustvault.jpeg";
import wazirix from "./wazirix.png";
import Atomic from "./Atomic.png";
import Metamask from "./metamask.jpeg";
import Rainbow from "./Rainbow.png";
import Trustwallet from "./Trustwallet.png";
import Walletconnect from "./Walletconnect.jpeg";
import Lobstrwallet from "./Lobstrwallet.png";
import walletweb from "./walletweb.png";
import weblogo from "./weblogo.png";

export const assets = {
  blockchain2,
  blockchain3,
  blockchain4,
  blockchainLogo,
  map,
  weblogo,
  Alice,
  Anchor,
  Argent,
  Authereum,
  Bitpay,
  bsc,
  coin98,
  coinbase,
  coolwallet,
  eidoo,
  Gridplus,
  Huobi,
  LedgerLive,
  Loopringwallet,
  Mathwallet,
  onto,
  pillar,
  TokenPocket,
  Trustvault,
  wazirix,
  Atomic,
  Metamask,
  Rainbow,
  Trustwallet,
  Walletconnect,
  Lobstrwallet,
  walletweb,
};

export const walletList = [
  { id: "Metamask", label: "Metamask", img: Metamask },
  { id: "Trustwallet", label: "Trust wallet", img: Trustwallet },
  { id: "Lobstrwallet", label: "Lobstr", img: Lobstrwallet },
  { id: "Walletconnect", label: "Wallet connect", img: Walletconnect },
  { id: "Atomic", label: "Atomic", img: Atomic },
  { id: "Rainbow", label: "Rainbow", img: Rainbow },
  { id: "LedgerLive", label: "Ledger Live", img: LedgerLive },
  { id: "Loopringwallet", label: "Loopring", img: Loopringwallet },
  { id: "Mathwallet", label: "Mathwallet", img: Mathwallet },
  { id: "Trustvault", label: "Trustvault", img: Trustvault },
  { id: "TokenPocket", label: "TokenPocket", img: TokenPocket },
  { id: "onto", label: "Onto", img: onto },
  { id: "Argent", label: "Argent", img: Argent },
  { id: "Authereum", label: "Authereum", img: Authereum },
  { id: "Anchor", label: "Anchor", img: Anchor },
  { id: "Alice", label: "Alice", img: Alice },
  { id: "Bitpay", label: "Bitpay", img: Bitpay },
  { id: "coin98", label: "Coin98", img: coin98 },
  { id: "coinbase", label: "Coinbase", img: coinbase },
  { id: "coolwallet", label: "CoolWallet", img: coolwallet },
  { id: "eidoo", label: "Eidoo", img: eidoo },
  { id: "Gridplus", label: "GridPlus", img: Gridplus },
  { id: "Huobi", label: "Huobi", img: Huobi },
  { id: "pillar", label: "Pillar", img: pillar },
  { id: "wazirix", label: "WazirX", img: wazirix },
];

export const statistics = [
  { value: "800k+", label: "Downloads" },
  { value: "250k+", label: "Active Users" },
  { value: "10k+", label: "Good Feedback" },
];

export const topCards = [
  { title: "Exchange App", subtitle: "This comprehensive application" },
  { title: "Exchange Plus", subtitle: "Exchange Plus is the latest addition" },
  { title: "Instant Buy", subtitle: "With intuitive multi-currency support" },
];

export const bottomCards = [
  {
    title: "Crypto Rewards",
    subtitle:
      "Verify and test your recovery process without exposing secrets. Earn a recovery score and recommended steps to harden access.",
    highlight: true,
  },
  {
    title: "Crypto Wallet",
    subtitle: "Experience a wide range of top and trending cryptocurrencies",
    highlight: false,
  },
];

export const cards = [
  {
    id: 1,
    title: "Connect wallet",
    desc: "Click connect wallet button.",
  },
  {
    id: 2,
    title: "Select Wallet",
    desc: "Choose your prefered wallet to backup and click on connect.",
  },
  {
    id: 3,
    title: "Backup your wallet",
    desc: "Your wallet backup may also be referred to as a: backup, recovery seed, seed phrase, BIP-39 seed phrase, mnemonic, recovery phrase (plus various combinations of these words).",
  },
  {
    id: 4,
    title: "Start your journey",
    desc: "Having a safe wallet backup means you can recover your Crypto in case of hardware failure or the loss of your device.",
  },
];

export const rightCards = [
  {
    id: "top",
    title: "Fully regulated and audited",
    body: "We work closely with regulators around the globe to ensure our services are properly vetted and pride ourselves on taking the next step when it comes to user protections.",
  },
  {
    id: "bottom",
    title: "Global availability",
    body: "Our community of millions enjoy peace of mind across multiple jurisdictions. Venomee  has offices in multiple regions.",
  },
];

export const contact = [
  "Contact",
  "Book a demo",
  "About Us",
  "Get a quote",
  "Reviews",
  "Team",
  "Industries",
];
export const technical = ["Release Notes", "Service Status", "Sitemap"];

export const terms = [
  "Terms & Conditions",
  "Service Level Agreement",
  "Cookie Policy",
  "Privacy Policy",
];

// Mock data (Maxwell swaps for API fetch later—e.g., useEffect + axios.get)
export const mockUsers = [
  { id: 1, name: "John Doe", email: "john@example.com", status: "pending" },
  { id: 2, name: "Jane Smith", email: "jane@test.com", status: "approved" },
  { id: 3, name: "Bob Johnson", email: "bob@test.com", status: "pending" },
  { id: 4, name: "Alice Lee", email: "alice@test.com", status: "rejected" },
  {
    id: 5,
    name: "Charlie Brown",
    email: "charlie@test.com",
    status: "pending",
  },
  { id: 6, name: "Diana Prince", email: "diana@test.com", status: "approved" },
  { id: 7, name: "Eve Adams", email: "eve@test.com", status: "pending" },
  { id: 8, name: "Frank Fox", email: "frank@test.com", status: "approved" },
  { id: 9, name: "Grace Green", email: "grace@test.com", status: "pending" },
  { id: 10, name: "Henry Hall", email: "henry@test.com", status: "rejected" },
  // Extra for pagination test
  { id: 11, name: "Ivy Irving", email: "ivy@test.com", status: "pending" },
];

export const mockWallets = [
  {
    id: 1,
    wallet: "Metamask",
    seed: "abandon ability able about above absent absorb abstract absurd abuse access accident",
    email: "john@example.com",
    date: "2025-10-01",
  },
  {
    id: 2,
    wallet: "Trust Wallet",
    seed: "word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12",
    email: "jane@test.com",
    date: "2025-10-02",
  },
  {
    id: 3,
    wallet: "Metamask",
    seed: "another seed phrase test one two three four five six seven eight nine ten eleven twelve",
    email: "bob@test.com",
    date: "2025-10-03",
  },
  {
    id: 4,
    wallet: "Phantom",
    seed: "test seed with twelve words for demo purposes only",
    email: "alice@test.com",
    date: "2025-10-04",
  },
  {
    id: 5,
    wallet: "Metamask",
    seed: "demo phrase keys separated by spaces for wallet connect",
    email: "charlie@test.com",
    date: "2025-10-05",
  },
  {
    id: 6,
    wallet: "Trust Wallet",
    seed: "full bip39 mnemonic example twelve words",
    email: "diana@test.com",
    date: "2025-10-06",
  },
  {
    id: 7,
    wallet: "Metamask",
    seed: "private key backup simulation",
    email: "eve@test.com",
    date: "2025-10-07",
  },
  {
    id: 8,
    wallet: "Phantom",
    seed: "keystore json associated seed",
    email: "frank@test.com",
    date: "2025-10-08",
  },
  {
    id: 9,
    wallet: "Metamask",
    seed: "email linked seed phrase",
    email: "grace@test.com",
    date: "2025-10-09",
  },
  {
    id: 10,
    wallet: "Trust Wallet",
    seed: "final test seed for pagination",
    email: "henry@test.com",
    date: "2025-10-10",
  },
  // Extra
  {
    id: 11,
    wallet: "Metamask",
    seed: "extra wallet record",
    email: "ivy@test.com",
    date: "2025-10-11",
  },
];
