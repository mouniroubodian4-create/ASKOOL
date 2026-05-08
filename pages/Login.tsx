
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';
import PasswordInput from '../components/PasswordInput';
import BackButton from '../components/BackButton';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      if (user.profileCompleted) {
        navigate(`/dashboard/${user.role}`);
      } else {
        navigate(`/onboarding/${user.role}`);
      }
    } catch (err: any) {
      setError(err.message || 'Email ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center bg-askool-light-gray py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-lg">
        <BackButton />
        <div>
          <h2 className="mt-2 text-center text-3xl font-extrabold text-askool-blue">
            Connectez-vous à votre compte
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ou <Link to="/rejoindre" className="font-medium text-askool-accent hover:text-orange-500">créez un nouveau compte</Link>.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email-address" className="block text-sm font-medium text-gray-700">Adresse email</label>
            <input id="email-address" name="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 bg-askool-blue text-white rounded-md focus:outline-none focus:ring-2 focus:ring-askool-accent/50 focus:border-askool-accent sm:text-sm" placeholder="exemple@domaine.com"/>
          </div>
          <div>
              <label htmlFor="password"className="block text-sm font-medium text-gray-700">Mot de passe</label>
              <PasswordInput
                id="password"
                name="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="mt-1"
                placeholder="Votre mot de passe"
              />
          </div>
          
          {error && <p className="text-red-600 text-sm text-center font-medium">{error}</p>}
          
          <div>
            <Button type="submit" loading={loading} className="w-full">
              Se connecter
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;