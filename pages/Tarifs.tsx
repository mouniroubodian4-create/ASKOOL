
import React from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

const Tarifs: React.FC = () => {
  const plans = [
    {
      name: 'Formule École Premium',
      price: '18 000 F CFA',
      period: '/ mois',
      features: [
        'Publication d’annonces illimitée',
        'Accès complet à la base de profils',
        'Outils de gestion des candidatures',
        'Support prioritaire 24/7',
        'Profil école mis en avant',
      ],
      cta: 'Commencer l’essai',
      link: '/register/ecole',
      featured: true,
    },
    {
      name: 'Formule Éducateur Pro',
      price: '2 000 F CFA',
      period: '/ mois',
      features: [
        'Profil Pro visible par les écoles',
        'Candidatures illimitées',
        'Notifications d’offres en temps réel',
        'Statistiques de visibilité du profil',
        'Badge "Profil Vérifié"',
      ],
      cta: 'S’abonner',
      link: '/register/educateur',
      featured: false,
    },
  ];

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="bg-askool-blue text-white inline-block px-6 py-3 rounded-lg mb-4">
            Tarifs transparents – Essai gratuit 14 jours (sans engagement, sans carte bancaire)
          </div>
          <h1 className="text-4xl font-extrabold text-askool-blue">
            Choisissez le plan qui vous convient
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Des offres simples et adaptées pour accompagner votre croissance et vos ambitions.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.featured ? 'border-2 border-askool-accent' : ''}`}>
              <div className="flex-grow">
                <h2 className="text-2xl font-bold text-askool-blue">{plan.name}</h2>
                <div className="mt-4">
                  <span className="text-4xl font-extrabold text-askool-blue">{plan.price}</span>
                  <span className="text-lg font-medium text-gray-500">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link to={plan.link} className="block w-full">
                  <Button variant={plan.featured ? 'primary' : 'secondary'} className="w-full text-center block">
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tarifs;
