
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const PourQui: React.FC = () => {
  const sections = [
    {
      title: 'Pour les écoles',
      benefits: [
        'Base d’enseignants qualifiés',
        'Publication illimitée d’annonces',
        'Gestion centralisée des candidatures',
        'Profils vérifiés pour plus de confiance',
        'Support prioritaire dédié',
      ],
      cta: 'Commencer maintenant',
      link: '/register/ecole',
    },
    {
      title: 'Pour les enseignants',
      benefits: [
        'Profil professionnel attractif',
        'Candidatures en un clic',
        'Notifications personnalisées',
        'Visibilité auprès de centaines d’écoles',
        'Accès à des opportunités exclusives',
      ],
      cta: 'Créer mon profil',
      link: '/register/educateur',
    },
    {
      title: 'Pour les étudiants',
      benefits: [
        'Offres de stages pédagogiques',
        'Opportunités de mentorat',
        'Construction d’un réseau professionnel',
        'Expérience pratique en milieu scolaire',
        'Premier pas vers une carrière dans l’éducation',
      ],
      cta: 'Explorer les opportunités',
      link: '/register/educateur',
    },
  ];

  return (
    <div className="bg-askool-light-gray py-16">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-center text-askool-blue">
          Une plateforme pour chaque acteur de l'éducation
        </h1>
        <p className="mt-4 text-center text-lg text-gray-600 max-w-3xl mx-auto">
          Que vous soyez une institution à la recherche de talents, un éducateur passionné ou un étudiant ambitieux, ASKOOL est fait pour vous.
        </p>

        <div className="mt-12 space-y-12">
          {sections.map((section, index) => (
            <Card key={index} className="!p-8 md:!p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-askool-blue">{section.title}</h2>
                  <ul className="mt-6 space-y-3">
                    {section.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link to={section.link}><Button>{section.cta}</Button></Link>
                  </div>
                </div>
                <div className="hidden md:block">
                    {/* Placeholder image */}
                    <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                       <p className="text-gray-500">Image {index + 1}</p>
                    </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PourQui;
