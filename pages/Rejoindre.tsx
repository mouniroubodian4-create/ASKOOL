
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import BackButton from '../components/BackButton';

const Rejoindre: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center bg-askool-light-gray py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <BackButton className="mb-6" />
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-askool-blue">Rejoignez ASKOOL</h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Choisissez votre profil pour commencer. Vous êtes à quelques clics de transformer votre recrutement ou votre carrière.
            </p>
            <div className="mt-10 grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <Link to="/register/ecole" className="block text-left">
                <Card className="h-full hover:border-askool-accent border-2 border-transparent transition-all duration-300">
                  <h2 className="text-2xl font-bold text-askool-blue">Je suis une école</h2>
                  <p className="mt-2 text-gray-600">Publiez vos offres, découvrez des profils qualifiés et recrutez les meilleurs talents pour votre institution.</p>
                  <div className="mt-4 font-bold text-askool-accent">
                    Créer un compte École &rarr;
                  </div>
                </Card>
              </Link>
              <Link to="/register/educateur" className="block text-left">
                <Card className="h-full hover:border-askool-accent border-2 border-transparent transition-all duration-300">
                  <h2 className="text-2xl font-bold text-askool-blue">Je suis un éducateur</h2>
                  <p className="mt-2 text-gray-600">Créez votre profil professionnel, postulez à des offres exclusives et donnez un nouvel élan à votre carrière.</p>
                  <div className="mt-4 font-bold text-askool-accent">
                    Créer un compte Éducateur &rarr;
                  </div>
                </Card>
              </Link>
            </div>
            <p className="mt-8 text-gray-600">
              Déjà membre ? <Link to="/login" className="font-semibold text-askool-accent hover:underline">Connectez-vous</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rejoindre;