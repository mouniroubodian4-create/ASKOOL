
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import * as api from '../services/api';
import Button from '../components/Button';
import { SchoolProfile } from '../types';

const OnboardingEcole: React.FC = () => {
  const { user, updateProfileCompletion } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Omit<SchoolProfile, 'id' | 'userId'>>({
    nomEcole: '',
    typeEcole: '',
    localisation: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.nomEcole || !formData.typeEcole) {
      setError("Le nom et le type de l'école sont obligatoires.");
      return;
    }
    setLoading(true);
    try {
      if (!user) throw new Error("Utilisateur non trouvé.");
      await api.updateSchoolProfile(formData);
      updateProfileCompletion(true);
      navigate('/dashboard/ecole');
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };
  
  const inputClasses = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-askool-accent/50 focus:border-askool-accent bg-askool-blue text-white placeholder-gray-400";

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-askool-light-gray py-12 px-4">
      <div className="w-full max-w-lg p-8 space-y-8 bg-white rounded-xl shadow-lg">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-askool-blue">Complétez votre profil École</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ces informations sont essentielles pour attirer les meilleurs talents.
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="nomEcole" className="block text-sm font-medium text-gray-700">Nom de l'école <span className="text-red-500">*</span></label>
            <input id="nomEcole" name="nomEcole" type="text" required value={formData.nomEcole} onChange={handleChange} className={inputClasses}/>
          </div>
          <div>
            <label htmlFor="typeEcole" className="block text-sm font-medium text-gray-700">Type d'école <span className="text-red-500">*</span></label>
            <select id="typeEcole" name="typeEcole" required value={formData.typeEcole} onChange={handleChange} className={`${inputClasses} pl-3 pr-10 text-base sm:text-sm`}>
              <option value="" disabled>Sélectionnez un type</option>
              <option value="primaire">Primaire</option>
              <option value="collège">Collège</option>
              <option value="lycée">Lycée</option>
              <option value="supérieur">Supérieur</option>
              <option value="université">Université</option>
            </select>
          </div>
          <div>
            <label htmlFor="localisation" className="block text-sm font-medium text-gray-700">Localisation (Ville/Quartier)</label>
            <input id="localisation" name="localisation" type="text" value={formData.localisation} onChange={handleChange} className={inputClasses}/>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea id="description" name="description" rows={4} value={formData.description} onChange={handleChange} className={inputClasses}></textarea>
          </div>
          {error && <p className="text-red-600 text-sm text-center font-medium">{error}</p>}
          <div>
            <Button type="submit" loading={loading} className="w-full">
              Enregistrer et continuer
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingEcole;