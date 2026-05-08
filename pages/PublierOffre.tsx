
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../services/api';
import Button from '../components/Button';
import BackButton from '../components/BackButton';

const PublierOffre: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    titre: '',
    typeContrat: '',
    localisation: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!formData.titre || !formData.typeContrat || !formData.description) {
      setError("Veuillez remplir tous les champs obligatoires (*).");
      return;
    }
    setLoading(true);
    try {
      await api.publishOffer(formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard/ecole');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de la publication.');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-askool-accent/50 focus:border-askool-accent bg-askool-blue text-white placeholder-gray-400";

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-askool-light-gray py-12 px-4">
      <div className="w-full max-w-lg p-8 space-y-8 bg-white rounded-xl shadow-lg">
        <BackButton />
        <div>
          <h2 className="text-center text-3xl font-extrabold text-askool-blue">Publier une nouvelle offre</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Décrivez le poste pour trouver le candidat idéal.
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="titre" className="block text-sm font-medium text-gray-700">Titre du poste <span className="text-red-500">*</span></label>
            <input id="titre" name="titre" type="text" required value={formData.titre} onChange={handleChange} className={inputClasses} placeholder="ex: Professeur de Mathématiques"/>
          </div>
          <div>
            <label htmlFor="typeContrat" className="block text-sm font-medium text-gray-700">Type de contrat <span className="text-red-500">*</span></label>
            <select id="typeContrat" name="typeContrat" required value={formData.typeContrat} onChange={handleChange} className={`${inputClasses} pl-3 pr-10 text-base sm:text-sm`}>
              <option value="" disabled>Sélectionnez un type</option>
              <option value="CDI">CDI</option>
              <option value="CDD">CDD</option>
              <option value="Stage">Stage</option>
              <option value="Vacataire">Vacataire</option>
            </select>
          </div>
          <div>
            <label htmlFor="localisation" className="block text-sm font-medium text-gray-700">Localisation</label>
            <input id="localisation" name="localisation" type="text" value={formData.localisation} onChange={handleChange} className={inputClasses} placeholder="ex: Dakar, Sénégal"/>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description du poste <span className="text-red-500">*</span></label>
            <textarea id="description" name="description" rows={6} required value={formData.description} onChange={handleChange} className={inputClasses} placeholder="Décrivez les missions, le profil recherché, etc."></textarea>
          </div>
          {error && <p className="text-red-600 text-sm text-center font-medium">{error}</p>}
          {success && <p className="text-green-600 text-sm text-center font-medium">Offre publiée avec succès ! Redirection en cours...</p>}
          <div>
            <Button type="submit" loading={loading} className="w-full" disabled={success}>
              Publier l'offre
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublierOffre;