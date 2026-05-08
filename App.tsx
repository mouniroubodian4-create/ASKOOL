
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Accueil from './pages/Accueil';
import Fonctionnalites from './pages/Fonctionnalites';
import PourQui from './pages/PourQui';
import Tarifs from './pages/Tarifs';
import APropos from './pages/APropos';
import Contact from './pages/Contact';
import Rejoindre from './pages/Rejoindre';
import Register from './pages/Register';
import Login from './pages/Login';
import OnboardingEcole from './pages/OnboardingEcole';
import OnboardingEducateur from './pages/OnboardingEducateur';
import DashboardEcole from './pages/DashboardEcole';
import DashboardEducateur from './pages/DashboardEducateur';
import PublierOffre from './pages/PublierOffre';
import ProfilEducateur from './pages/ProfilEducateur';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/fonctionnalites" element={<Fonctionnalites />} />
            <Route path="/pour-qui" element={<PourQui />} />
            <Route path="/tarifs" element={<Tarifs />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/contact" element={<Contact />} />
            
            <Route path="/rejoindre" element={<Rejoindre />} />
            <Route path="/register/:role" element={<Register />} />
            <Route path="/login" element={<Login />} />
            
            <Route path="/onboarding/ecole" element={<ProtectedRoute roles={['ecole']}><OnboardingEcole /></ProtectedRoute>} />
            <Route path="/onboarding/educateur" element={<ProtectedRoute roles={['educateur']}><OnboardingEducateur /></ProtectedRoute>} />
            
            <Route path="/dashboard/ecole" element={<ProtectedRoute roles={['ecole']} requireProfileComplete><DashboardEcole /></ProtectedRoute>} />
            <Route path="/dashboard/educateur" element={<ProtectedRoute roles={['educateur']} requireProfileComplete><DashboardEducateur /></ProtectedRoute>} />
            <Route path="/publier-offre" element={<ProtectedRoute roles={['ecole']} requireProfileComplete><PublierOffre /></ProtectedRoute>} />
            <Route path="/profil/educateur" element={<ProtectedRoute roles={['educateur']} requireProfileComplete><ProfilEducateur /></ProtectedRoute>} />


            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;