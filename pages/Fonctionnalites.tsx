
import React from 'react';
import Card from '../components/Card';

const features = [
  'Recherche par matière et niveau',
  'Profils éducateurs détaillés',
  'Dépôt d’annonces pour les écoles',
  'Candidature en un clic',
  'Notifications intelligentes',
  'Tableau de bord personnalisé',
];

const steps = [
  { number: 1, title: 'Créez votre profil', description: 'Inscrivez-vous en tant qu\'école ou éducateur et complétez votre profil pour maximiser votre visibilité.' },
  { number: 2, title: 'Publiez ou recherchez', description: 'Les écoles publient leurs offres d\'emploi, les éducateurs recherchent les opportunités qui leur correspondent.' },
  { number: 3, title: 'Recrutez facilement', description: 'Connectez-vous, échangez et finalisez le processus de recrutement directement sur la plateforme.' },
];

const Fonctionnalites: React.FC = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-center text-askool-blue">
          Fonctionnalités puissantes
        </h1>
        <p className="mt-4 text-center text-lg text-gray-600 max-w-2xl mx-auto">
          Des outils conçus pour simplifier et optimiser chaque étape du recrutement éducatif.
        </p>
        
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-askool-accent text-white">
                  {/* Placeholder Icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-askool-blue">{feature}</h3>
            </Card>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-askool-blue">Comment ça marche ?</h2>
          <div className="mt-10 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 transform -translate-y-1/2"></div>
            <div className="grid md:grid-cols-3 gap-12 relative">
              {steps.map((step) => (
                <div key={step.number} className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white border-2 border-askool-blue text-askool-blue font-bold text-2xl mx-auto mb-4 relative z-10">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-askool-blue">{step.title}</h3>
                  <p className="mt-2 text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fonctionnalites;
