
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';
import PasswordInput from '../components/PasswordInput';
import BackButton from '../components/BackButton';
import { UserRole } from '../types';

const Register: React.FC = () => {
  const { role } = useParams<{ role: UserRole }>();
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
      email: '',
      password: '',
      confirmPassword: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  if (!role || (role !== 'ecole' && role !== 'educateur')) {
    return <div className="text-center py-20">Rôle invalide. Veuillez <Link to="/rejoindre" className="text-askool-accent">recommencer</Link>.</div>;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({...prev, [name]: value}));
      if (errors[name]) {
          setErrors(prev => ({...prev, [name]: ''}));
      }
      if (name === 'confirmPassword' && errors.confirmPassword) {
           setErrors(prev => ({...prev, confirmPassword: ''}));
      }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: 'Les mots de passe ne correspondent pas.' });
      return;
    }
    setLoading(true);
    try {
      await register(formData.email, formData.password, role);
      navigate(`/onboarding/${role}`);
    } catch (err: any) {
      setErrors({ form: err.message || 'Une erreur est survenue lors de l\'inscription.' });
    } finally {
        setLoading(false);
    }
  };

  const roleText = role === 'ecole' ? 'une École' : 'un Éducateur';
  
  return (
    <div className="flex items-center justify-center bg-askool-light-gray py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-lg">
        <BackButton />
        <div>
          <h2 className="mt-2 text-center text-3xl font-extrabold text-askool-blue">
            Créer un compte {roleText}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ou <Link to="/login" className="font-medium text-askool-accent hover:text-orange-500">connectez-vous</Link> si vous avez déjà un compte.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Adresse email</label>
              <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 bg-askool-blue text-white rounded-md focus:outline-none focus:ring-2 focus:ring-askool-accent/50 focus:border-askool-accent sm:text-sm" placeholder="exemple@domaine.com"/>
            </div>
            <div>
              <label htmlFor="password"className="block text-sm font-medium text-gray-700">Mot de passe</label>
              <PasswordInput id="password" name="password" value={formData.password} onChange={handleChange} required className="mt-1" placeholder="Créez un mot de passe"/>
            </div>
             <div>
              <label htmlFor="confirmPassword"className="block text-sm font-medium text-gray-700">Confirmer le mot de passe</label>
              <PasswordInput id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required className="mt-1" placeholder="Confirmez votre mot de passe"/>
               {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>}
            </div>

          {errors.form && <p className="text-red-600 text-sm text-center font-medium">{errors.form}</p>}

          <div>
            <Button type="submit" loading={loading} className="w-full">
              S'inscrire
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;