
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const NotFound: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh] text-center px-6">
      <div>
        <h1 className="text-6xl font-extrabold text-askool-accent">404</h1>
        <h2 className="mt-2 text-3xl font-bold text-askool-blue">Page non trouvée</h2>
        <p className="mt-4 text-gray-600">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-8">
          <Link to="/">
            <Button>Retour à l'accueil</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
