
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const Accueil: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-askool-blue text-white">
        <div className="container mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Simplifiez le recrutement éducatif
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Connectez écoles et enseignants en un clic. La plateforme numérique qui facilite le recrutement dans le secteur éducatif privé.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link to="/fonctionnalites"><Button variant="secondary">Découvrir ASKOOL</Button></Link>
            <Link to="/rejoindre"><Button variant="primary">Créer un compte</Button></Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <h3 className="text-xl font-bold text-askool-blue">Gain de temps</h3>
              <p className="mt-2 text-gray-600">Automatisez vos processus de recrutement et trouvez les bons profils plus rapidement.</p>
            </Card>
            <Card className="text-center">
              <h3 className="text-xl font-bold text-askool-blue">Fiabilité des profils</h3>
              <p className="mt-2 text-gray-600">Accédez à une base de données d'éducateurs qualifiés et de profils vérifiés.</p>
            </Card>
            <Card className="text-center">
              <h3 className="text-xl font-bold text-askool-blue">Recrutement simplifié</h3>
              <p className="mt-2 text-gray-600">Gérez vos candidatures, publiez des annonces et recrutez en quelques clics.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-askool-light-gray py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-askool-blue">Ce qu'ils en disent</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-8">
            <Card>
              <p className="text-gray-600">"ASKOOL a transformé notre manière de recruter. C'est rapide, efficace et les profils sont de grande qualité."</p>
              <p className="mt-4 font-bold text-askool-blue">- Directrice, École Les Flamboyants</p>
            </Card>
            <Card>
              <p className="text-gray-600">"J'ai trouvé mon poste de rêve en une semaine grâce à la plateforme. L'interface est intuitive et les offres pertinentes."</p>
              <p className="mt-4 font-bold text-askool-blue">- M. Diallo, Professeur de Mathématiques</p>
            </Card>
            <Card>
              <p className="text-gray-600">"Une solution indispensable pour toute institution éducative moderne au Sénégal."</p>
              <p className="mt-4 font-bold text-askool-blue">- Responsable RH, Groupe Scolaire Bilingue</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-askool-blue text-white">
        <div className="container mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">Rejoignez dès aujourd’hui la communauté éducative numérique du Sénégal.</h2>
          <div className="mt-8">
            <Link to="/rejoindre"><Button variant="primary">Commencer maintenant</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Accueil;
