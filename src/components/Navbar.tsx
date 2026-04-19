import { Apple, Search, ShoppingBag } from "lucide-react";

const NAV_LINKS = [
  "Store", "Mac", "iPad", "iPhone", "Watch", "AirPods", 
  "TV & Home", "Entertainment", "Accessories", "Support"
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#fbfbfd]/80 backdrop-blur-md border-b border-[#d2d2d7]" id="main-nav">
      <div className="max-w-[1024px] mx-auto px-4 flex items-center justify-between h-12">
        <a href="/" className="hover:opacity-70 transition-opacity" id="nav-logo">
          <Apple size={18} />
        </a>
        
        <ul className="hidden md:flex items-center space-x-8 text-[12px] font-normal text-[#1d1d1f]/80">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-[#1d1d1f] transition-colors" id={`nav-link-${link.toLowerCase().replace(/\s+/g, '-')}`}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center space-x-6 text-[#1d1d1f]/80">
          <button className="hover:opacity-70 transition-opacity" id="nav-search">
            <Search size={16} />
          </button>
          <button className="hover:opacity-70 transition-opacity" id="nav-cart">
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </nav>
  );
}
