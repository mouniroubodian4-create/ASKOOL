
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import * as api from '../services/api';
import Button from '../components/Button';
import { EducatorProfile } from '../types';

const OnboardingEducateur: React.FC = () => {
  const { user, updateProfileCompletion } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Omit<EducatorProfile, 'id' | 'userId'>>({
    nomComplet: '',
    matierePrincipale: '',
    niveauIntervention: '',
    localisation: '',
    anneesExperience: 0,
    bio: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ 
        ...formData, 
        [name]: name === 'anneesExperience' ? (value === '' ? 0 : parseInt(value, 10)) : value 
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.nomComplet || !formData.matierePrincipale || !formData.niveauIntervention) {
      setError("Veuillez remplir tous les champs obligatoires (*).");
      return;
    }
    setLoading(true);
    try {
      if (!user) throw new Error("Utilisateur non trouvé.");
      await api.updateEducatorProfile(formData);
      updateProfileCompletion(true);
      navigate('/dashboard/educateur');
    // FIX: Added curly braces to the catch block to correctly handle the error.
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
          <h2 className="text-center text-3xl font-extrabold text-askool-blue">Complétez votre profil Éducateur</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Un profil complet augmente vos chances d'être contacté par les écoles.
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="nomComplet" className="block text-sm font-medium text-gray-700">Nom complet <span className="text-red-500">*</span></label>
            <input id="nomComplet" name="nomComplet" type="text" required value={formData.nomComplet} onChange={handleChange} className={inputClasses}/>
          </div>
          <div>
            <label htmlFor="matierePrincipale" className="block text-sm font-medium text-gray-700">Matière principale <span className="text-red-500">*</span></label>
            <input id="matierePrincipale" name="matierePrincipale" type="text" required value={formData.matierePrincipale} onChange={handleChange} className={inputClasses}/>
          </div>
           <div>
            <label htmlFor="niveauIntervention" className="block text-sm font-medium text-gray-700">Niveau d'intervention <span className="text-red-500">*</span></label>
            <select id="niveauIntervention" name="niveauIntervention" required value={formData.niveauIntervention} onChange={handleChange} className={`${inputClasses} pl-3 pr-10 py-2 text-base sm:text-sm`}>
              <option value="" disabled>Sélectionnez un niveau</option>
              <option value="primaire">Primaire</option>
              <option value="collège">Collège</option>
              <option value="lycée">Lycée</option>
              <option value="supérieur">Supérieur</option>
            </select>
          </div>
          <div>
            <label htmlFor="localisation" className="block text-sm font-medium text-gray-700">Localisation</label>
            <input id="localisation" name="localisation" type="text" value={formData.localisation} onChange={handleChange} className={inputClasses}/>
          </div>
          <div>
            <label htmlFor="anneesExperience" className="block text-sm font-medium text-gray-700">Années d'expérience</label>
            <input id="anneesExperience" name="anneesExperience" type="number" min="0" value={formData.anneesExperience} onChange={handleChange} className={inputClasses}/>
          </div>
          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Courte biographie</label>
            <textarea id="bio" name="bio" rows={3} value={formData.bio} onChange={handleChange} className={inputClasses}></textarea>
          </div>
          {error && <p className="text-red-600 text-sm text-center font-medium">{error}</p>}
          <div>
            <Button type="submit" loading={loading} className="w-full">
              Enregistrer et accéder à mon espace
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingEducateur;
