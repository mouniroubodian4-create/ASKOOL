
import React from 'react';
import Card from '../components/Card';

const APropos: React.FC = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-extrabold text-center text-askool-blue">
          Notre mission : Révolutionner le recrutement éducatif
        </h1>
        <p className="mt-6 text-lg text-center text-gray-600">
          ASKOOL est né d'une ambition simple : simplifier, professionnaliser et digitaliser le recrutement éducatif en Afrique. Nous croyons que mettre en relation les bonnes institutions avec les bons talents est la clé pour construire l'avenir de l'éducation sur le continent.
        </p>

        <div className="mt-12 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-askool-blue">Vision</h2>
            <p className="mt-2 text-gray-700">Devenir la plateforme de référence pour l'emploi dans le secteur de l'éducation en Afrique francophone, en favorisant la transparence, la méritocratie et l'excellence.</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-askool-blue">Nos valeurs</h2>
            <div className="mt-4 grid md:grid-cols-3 gap-6">
              <div className="bg-askool-light-gray p-6 rounded-lg">
                <h3 className="font-bold text-askool-blue">Fiabilité</h3>
                <p className="text-sm text-gray-600 mt-1">Nous nous engageons à ne proposer que des profils et des offres de qualité.</p>
              </div>
              <div className="bg-askool-light-gray p-6 rounded-lg">
                <h3 className="font-bold text-askool-blue">Inclusion</h3>
                <p className="text-sm text-gray-600 mt-1">Créer des opportunités pour tous, des jeunes diplômés aux éducateurs expérimentés.</p>
              </div>
              <div className="bg-askool-light-gray p-6 rounded-lg">
                <h3 className="font-bold text-askool-blue">Impact</h3>
                <p className="text-sm text-gray-600 mt-1">Contribuer positivement à l'amélioration de la qualité de l'éducation.</p>
              </div>
            </div>
          </div>
        </div>

        <Card className="mt-12 bg-askool-blue text-white">
          <h2 className="text-2xl font-bold">Protection des données</h2>
          <p className="mt-2 text-gray-300">
            Votre confiance est notre priorité. ASKOOL s'engage à protéger vos données personnelles conformément aux réglementations en vigueur, notamment la loi sur la protection des données à caractère personnel du Sénégal (CDP) et les principes du RGPD.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default APropos;
