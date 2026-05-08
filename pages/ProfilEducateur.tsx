
import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import BackButton from '../components/BackButton';

const Icon = ({ path, className = "h-5 w-5" }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d={path} clipRule="evenodd" />
  </svg>
);

const ProfilEducateur: React.FC = () => {
  const [activeTab, setActiveTab] = useState('candidatures');

  return (
    <div className="bg-askool-light-gray min-h-screen py-12 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-6">
            <BackButton label="Retour au tableau de bord" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-8">
            {/* Header Card */}
            <Card className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80" 
                alt="Photo de profil de Cheikh DIOP" 
                className="w-32 h-32 rounded-full mx-auto ring-4 ring-askool-accent/50 p-1 object-cover"
              />
              <h1 className="mt-4 text-2xl font-bold text-askool-blue">Cheikh DIOP</h1>
              <p className="text-gray-600">Physique-Chimie, Mathématiques</p>
              <div className="mt-3 flex justify-center items-center space-x-2">
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Profil vérifié</span>
                <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Top Éducateur</span>
              </div>
              <div className="mt-4 flex space-x-2">
                <Button variant="primary" className="w-full text-sm">Modifier profil</Button>
                <Button variant="secondary" className="w-full text-sm">Partager</Button>
              </div>
            </Card>

            {/* Quick Summary Card */}
            <Card>
              <h2 className="font-bold text-askool-blue mb-4">Résumé rapide</h2>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center"><Icon path="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" className="h-5 w-5 mr-3 text-askool-blue" /> 8 ans d'expérience</li>
                <li className="flex items-center"><Icon path="M12 14l9-5-9-5-9 5 9 5z" className="h-5 w-5 mr-3 text-askool-blue" /> Niveaux : Lycée, Supérieur</li>
                <li className="flex items-center"><Icon path="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" className="h-5 w-5 mr-3 text-askool-blue" /> Disponible immédiatement</li>
                <li className="flex items-center"><Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM12 11a3 3 0 100-6 3 3 0 000 6z" className="h-5 w-5 mr-3 text-askool-blue" /> Dakar, Sénégal</li>
              </ul>
            </Card>
            
             {/* Availability Card */}
            <Card>
              <h2 className="font-bold text-askool-blue mb-4">Disponibilités</h2>
              <p className="text-sm text-gray-600 mb-2">Jours : Lundi, Mardi, Mercredi, Jeudi, Vendredi</p>
              <p className="text-sm text-gray-600 mb-4">Horaires : 8h00 - 18h00</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Remplacements urgents</span>
                <button role="switch" aria-checked="true" className="bg-green-500 relative inline-flex h-6 w-11 items-center rounded-full">
                  <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition"></span>
                </button>
              </div>
            </Card>

          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Presentation */}
            <Card>
                <h2 className="font-bold text-xl text-askool-blue mb-3">Présentation</h2>
                <p className="text-gray-700 leading-relaxed">
                  Professeur passionné avec 8 ans d'expérience dans l'enseignement secondaire et supérieur. Spécialisé en pédagogie active pour rendre les sciences accessibles et captivantes.
                </p>
                <div className="mt-4 bg-gray-200 aspect-video rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Vidéo de présentation (facultatif)</p>
                </div>
            </Card>
            
            {/* Skills & Subjects */}
            <Card>
              <h2 className="font-bold text-xl text-askool-blue mb-4">Compétences & Matières</h2>
              <div className="flex flex-wrap gap-2">
                {['Physique (Lycée)', 'Chimie (Lycée)', 'Mathématiques (Lycée)', 'Algèbre (Supérieur)', 'Pédagogie différenciée', 'TICE'].map(skill => (
                  <span key={skill} className="bg-askool-blue/10 text-askool-blue text-sm font-semibold px-3 py-1 rounded-full">{skill}</span>
                ))}
              </div>
            </Card>

            {/* Academic & Professional Path */}
            <Card>
              <h2 className="font-bold text-xl text-askool-blue mb-4">Parcours & Expériences</h2>
              <div>
                <h3 className="font-semibold text-askool-blue mb-2">Parcours académique</h3>
                <ul className="border-l-2 border-askool-accent/30 pl-4 space-y-3 text-sm">
                  <li><strong>Master Physique Fondamentale</strong> - Université Cheikh Anta Diop (2014)</li>
                  <li><strong>Licence Sciences Physiques</strong> - Université Cheikh Anta Diop (2012)</li>
                </ul>
              </div>
              <div className="mt-6">
                <h3 className="font-semibold text-askool-blue mb-2">Expérience professionnelle</h3>
                <ul className="border-l-2 border-askool-accent/30 pl-4 space-y-4 text-sm">
                   <li>
                      <p className="font-bold">Professeur de Physique-Chimie</p>
                      <p className="text-gray-600">Lycée d'Excellence de Dakar | 2016 - Présent</p>
                      <p className="text-gray-500 text-xs mt-1">Préparation aux examens nationaux, encadrement de projets scientifiques.</p>
                   </li>
                    <li>
                      <p className="font-bold">Assistant de Cours</p>
                      <p className="text-gray-600">Faculté des Sciences et Techniques, UCAD | 2014 - 2016</p>
                      <p className="text-gray-500 text-xs mt-1">Travaux dirigés pour les étudiants de première année.</p>
                   </li>
                </ul>
              </div>
            </Card>
            
            {/* Documents */}
            <Card>
              <h2 className="font-bold text-xl text-askool-blue mb-4">Portfolio & Documents</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['CV.pdf', 'Diplôme Master.pdf', 'Attestation.pdf', 'Recommandation.pdf'].map(doc => (
                   <div key={doc} className="text-center">
                    <div className="bg-gray-200 h-24 rounded-lg flex items-center justify-center mb-2">
                      <Icon path="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" className="h-8 w-8 text-gray-500"/>
                    </div>
                    <a href="#" className="text-xs text-askool-blue hover:underline font-medium">{doc}</a>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tabs Section */}
            <Card>
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                  <button onClick={() => setActiveTab('candidatures')} className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'candidatures' ? 'border-askool-accent text-askool-accent' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    Candidatures & Interactions
                  </button>
                  <button onClick={() => setActiveTab('evaluations')} className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'evaluations' ? 'border-askool-accent text-askool-accent' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    Notes & Évaluations
                  </button>
                  <button onClick={() => setActiveTab('parametres')} className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'parametres' ? 'border-askool-accent text-askool-accent' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    Paramètres
                  </button>
                </nav>
              </div>
              <div className="pt-6">
                {activeTab === 'candidatures' && <div>Contenu des candidatures...</div>}
                {activeTab === 'evaluations' && <div><p>⭐ 4.8/5 (basé sur 12 évaluations)</p></div>}
                {activeTab === 'parametres' && <div>
                  <ul className="space-y-2 text-sm text-askool-blue">
                    <li><a href="#" className="hover:underline">Modifier mot de passe</a></li>
                    <li><a href="#" className="hover:underline">Gérer les notifications</a></li>
                    <li><a href="#" className="text-red-600 hover:underline">Supprimer le compte</a></li>
                  </ul>
                </div>}
              </div>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilEducateur;
