
import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Logo from './Logo';

const NavLinks = ({ isMobile, onLinkClick }: { isMobile?: boolean, onLinkClick?: () => void }) => {
  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'text-white bg-askool-blue/20' : 'text-gray-300 hover:bg-askool-blue/10 hover:text-white'
    } ${isMobile ? 'block w-full text-left' : ''}`;

  return (
    <>
      <NavLink to="/" className={navLinkClasses} onClick={onLinkClick}>Accueil</NavLink>
      <NavLink to="/fonctionnalites" className={navLinkClasses} onClick={onLinkClick}>Fonctionnalités</NavLink>
      <NavLink to="/pour-qui" className={navLinkClasses} onClick={onLinkClick}>Pour qui ?</NavLink>
      <NavLink to="/tarifs" className={navLinkClasses} onClick={onLinkClick}>Tarifs</NavLink>
      <NavLink to="/a-propos" className={navLinkClasses} onClick={onLinkClick}>À propos</NavLink>
      <NavLink to="/contact" className={navLinkClasses} onClick={onLinkClick}>Contact</NavLink>
    </>
  );
};

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    return `/dashboard/${user.role}`;
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-askool-blue text-white sticky top-0 z-50 shadow-md">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-white rounded-lg p-1 group-hover:bg-gray-100 transition-colors">
                <Logo className="h-6 w-6 text-askool-accent" />
              </div>
              <span className="text-2xl font-bold text-white">Askool</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <NavLinks />
          </div>

          <div className="hidden md:flex items-center">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to={getDashboardLink()} className="bg-askool-accent hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 text-sm">
                  Mon Espace
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-transparent hover:bg-askool-blue/20 text-white font-semibold py-2 px-4 border border-white/50 hover:border-white rounded-lg transition-colors duration-300 text-sm"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link to="/rejoindre" className="bg-askool-accent hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                Se connecter / S'inscrire
              </Link>
            )}
          </div>
          
          <div className="md:hidden flex items-center">
            <button onClick={handleMobileMenuToggle} aria-label="Ouvrir le menu">
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden pb-3">
            <div className="space-y-1">
              <NavLinks isMobile onLinkClick={() => setIsMobileMenuOpen(false)} />
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700">
               {user ? (
                <div className="flex flex-col space-y-3">
                  <Link to={getDashboardLink()} onClick={() => setIsMobileMenuOpen(false)} className="bg-askool-accent hover:bg-orange-600 text-white text-center font-bold py-2 px-4 rounded-lg transition-colors duration-300 text-sm">
                    Mon Espace
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                    className="bg-transparent hover:bg-askool-blue/20 text-white font-semibold py-2 px-4 border border-white/50 hover:border-white rounded-lg transition-colors duration-300 text-sm"
                  >
                    Déconnexion
                  </button>
                </div>
              ) : (
                <Link to="/rejoindre" onClick={() => setIsMobileMenuOpen(false)} className="block bg-askool-accent hover:bg-orange-600 text-white text-center font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                  Se connecter / S'inscrire
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
