
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer: React.FC = () => {
    const socialLinks = [
        { name: 'Facebook', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"/></svg> },
        { name: 'LinkedIn', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.98v16h4.98v-8.396c0-2.002.88-3.58 2.982-3.58 2.104 0 2.922 1.58 2.922 3.58v8.396h4.98v-10.396c0-4.99-2.708-7.61-6.42-7.61-3.322 0-5.482 1.835-5.482 1.835v-1.835h-4.98v16h4.98v-8.396c0-2.002.88-3.58 2.982-3.58 2.104 0 2.922 1.58 2.922 3.58v8.396h4.98v-10.396c0-4.99-2.708-7.61-6.42-7.61-3.322 0-5.482 1.835-5.482 1.835v-1.835h-4.98z"/></svg> },
        { name: 'TikTok', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.86-.95-6.69-2.8-1.95-1.98-2.85-4.81-2.61-7.56.21-2.44 1.39-4.76 3.22-6.31 1.8-1.56 4.14-2.32 6.5-2.28 1.37.02 2.74.01 4.11.02.02-1.51-.48-2.99-1.49-4.09-1.07-1.16-2.6-1.73-4.14-1.79-.05-2.05-.04-4.11-.01-6.16z"/></svg> },
    ];
  return (
    <footer className="bg-askool-blue text-white mt-16">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link to="/" className="flex items-center gap-2">
                <div className="bg-white rounded-lg p-1">
                  <Logo className="h-6 w-6 text-askool-accent" />
                </div>
                <h2 className="text-3xl font-bold text-white">Askool</h2>
            </Link>
            <p className="text-gray-400 text-base">
              Simplifions ensemble le recrutement éducatif en Afrique.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">{item.name}</span>
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Navigation</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/fonctionnalites" className="text-base text-gray-400 hover:text-white">Fonctionnalités</Link></li>
                  <li><Link to="/tarifs" className="text-base text-gray-400 hover:text-white">Tarifs</Link></li>
                  <li><Link to="/contact" className="text-base text-gray-400 hover:text-white">Contact</Link></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Légal</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/a-propos" className="text-base text-gray-400 hover:text-white">À propos</Link></li>
                  <li><a href="#" className="text-base text-gray-400 hover:text-white">Confidentialité</a></li>
                  <li><a href="#" className="text-base text-gray-400 hover:text-white">Conditions</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 xl:text-center">&copy; {new Date().getFullYear()} ASKOOL. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
