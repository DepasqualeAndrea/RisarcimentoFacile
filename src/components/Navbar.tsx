import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Come funziona', path: '/come-funziona' },
    { name: 'Servizi', path: '/servizi' },
    { name: 'Chi siamo', path: '/chi-siamo' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contatti', path: '/contatti' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-[60px] md:h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center flex-shrink-0 text-xl font-bold tracking-tighter uppercase text-primary" onClick={closeMenu}>
          Risarcimento<span className="text-accent">Facile</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex space-x-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[12px] font-semibold uppercase tracking-widest transition-colors duration-200 ${
                  location.pathname === link.path
                    ? 'text-accent underline underline-offset-4'
                    : 'hover:text-accent'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link
            to="/prenota"
            className="bg-accent text-white hover:bg-accent-light text-[12px] uppercase tracking-widest font-bold px-6 py-3 transition-colors duration-200 flex items-center"
          >
            Prenota ora
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-primary p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-primary z-40 flex flex-col pt-8 pb-4 px-6 overflow-y-auto">
          <div className="flex flex-col space-y-6">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={`text-lg font-medium ${
                  location.pathname === link.path ? 'text-accent' : 'text-white/90'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <Link
              to="/prenota"
              onClick={closeMenu}
              className="bg-accent text-primary-dark w-full text-center py-4 rounded-md font-bold text-lg inline-block uppercase tracking-wide"
            >
              Prenota ora
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
