
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import * as api from '../services/api';
import Modal from '../components/Modal';
import Button from '../components/Button';
import Card from '../components/Card';
import Logo from '../components/Logo';
import { JobOfferWithSchool, Application, EducatorProfile } from '../types';

// --- Icons ---
const Icons = {
  Home: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>,
  Briefcase: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 003.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" /></svg>,
  PaperAirplane: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>,
  Chat: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>,
  User: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>,
  Star: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>,
  Cog: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 018.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.43.816 1.056.816 1.791a2.571 2.571 0 002.572 2.572v.005c0 .735-.32 1.36-.816 1.79-1.396 1.216-2.615 2.72-3.606 4.354-.316.516-.95.733-1.488.472l-.372-.182a1.087 1.087 0 01-.557-1.157 18.19 18.19 0 00-.312-3.805m-3.1-6.17a18.04 18.04 0 01-.312-3.805 1.087 1.087 0 01.557-1.157l.372-.182c.538-.261 1.172-.044 1.488.472 1.012 1.674 2.21 3.138 3.606 4.354M8.618 10.662A2.96 2.96 0 006.292 7.74" /></svg>,
  Bell: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0M3.124 7.5A8.969 8.969 0 015.292 3m13.416 0a8.969 8.969 0 012.168 4.5" /></svg>,
  CheckBadge: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-500"><path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.491 4.491 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" /></svg>,
  Search: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>,
  MapPin: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>,
  Clock: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Bolt: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>,
  LockClosed: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
};

const SidebarItem = ({ icon: Icon, label, active = false, onClick, to }: any) => {
    const Component = to ? Link : 'button';
    return (
        <Component 
            to={to} 
            onClick={onClick}
            className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all duration-200 ${active ? 'bg-askool-blue text-white shadow-md' : 'text-gray-500 hover:bg-gray-100 hover:text-askool-blue'}`}
        >
            <Icon />
            <span className="font-medium text-sm">{label}</span>
        </Component>
    );
}

const ProgressBar = ({ percentage, colorClass = 'bg-askool-accent' }: { percentage: number, colorClass?: string }) => (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className={`${colorClass} h-2.5 rounded-full transition-all duration-1000 ease-out`} style={{ width: `${percentage}%` }}></div>
    </div>
);

const DashboardEducateur: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [profile, setProfile] = useState<EducatorProfile | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [recommendedOffers, setRecommendedOffers] = useState<any[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState<JobOfferWithSchool | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [profileData, statsData, recOffers, appsData, notifsData] = await Promise.all([
        api.getEducatorProfile(),
        api.getEducatorStats(),
        api.getRecommendedOffers(),
        api.getEducatorApplications(),
        api.getEducatorNotifications()
      ]);

      setProfile(profileData);
      setStats(statsData);
      setRecommendedOffers(recOffers);
      setApplications(appsData);
      setNotifications(notifsData);

    } catch (error) {
      console.error("Erreur lors de la récupération des données:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleApply = async (offerId: string) => {
    try {
        await api.applyToOffer(offerId);
        fetchData(); 
        setSelectedOffer(null);
    } catch (error) {
        alert((error as Error).message);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      'En attente': 'bg-yellow-100 text-yellow-800',
      'Acceptée': 'bg-green-100 text-green-800',
      'Refusée': 'bg-red-100 text-red-800'
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${(styles as any)[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen bg-gray-50"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-askool-blue"></div></div>;
  }

  const appliedOfferIds = new Set(applications.map(app => app.offerId));

  const renderContent = () => {
    switch(activeSection) {
        case 'offers':
            return (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-askool-blue">Offres disponibles</h2>
                        <div className="flex space-x-2">
                             <input type="text" placeholder="Rechercher une offre..." className="px-4 py-2 border border-gray-300 rounded-lg text-sm w-64" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Duplicate recommended offers to simulate a larger list */}
                        {[...recommendedOffers, ...recommendedOffers].map((offer, index) => (
                            <div key={`${offer.id}-${index}`} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl font-bold text-gray-400">
                                            {offer.schoolName.charAt(0)}
                                        </div>
                                        {offer.matchScore && (
                                            <span className="bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-full border border-green-100">
                                                {offer.matchScore}% Match
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{offer.titre}</h3>
                                    <p className="text-sm text-gray-500 mb-3">{offer.schoolName}</p>
                                    
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">{offer.typeContrat}</span>
                                        <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">{offer.localisation}</span>
                                    </div>
                                </div>
                                <Button variant="secondary" className="w-full !py-2 !text-sm border-gray-200 hover:border-askool-blue" onClick={() => setSelectedOffer(offer)}>
                                    Voir l'offre
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            );
        case 'applications':
            return (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-askool-blue">Mes candidatures</h2>
                    <Card className="!p-0 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-500 font-medium">
                                    <tr>
                                        <th className="px-6 py-3">Offre</th>
                                        <th className="px-6 py-3">École</th>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3">Statut</th>
                                        <th className="px-6 py-3 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {applications.map((app) => (
                                        <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{app.offerTitle}</td>
                                            <td className="px-6 py-4 text-gray-500">{app.schoolName}</td>
                                            <td className="px-6 py-4 text-gray-400 text-xs">{new Date(app.appliedAt).toLocaleDateString()}</td>
                                            <td className="px-6 py-4">
                                                {getStatusBadge(app.status)}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-gray-400 hover:text-askool-blue font-medium text-xs">Détails</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {applications.length === 0 && (
                                        <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Aucune candidature pour le moment.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            );
        case 'messages':
             return (
                <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-askool-blue">Messages</h2>
                    </div>
                    <div className="flex-1 flex items-center justify-center bg-gray-50">
                        <div className="text-center">
                            <div className="mx-auto h-16 w-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                                <Icons.Chat />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900">Boîte de réception vide</h3>
                            <p className="text-gray-500 mt-2">Vos échanges avec les écoles apparaîtront ici.</p>
                        </div>
                    </div>
                </div>
            );
        case 'premium':
            return (
                <div className="max-w-4xl mx-auto space-y-6">
                     <h2 className="text-2xl font-bold text-askool-blue">Passez au Premium</h2>
                     <div className="bg-gradient-to-r from-askool-blue to-blue-900 rounded-2xl p-8 text-white text-center">
                         <h3 className="text-3xl font-extrabold mb-4">Formule Éducateur Pro</h3>
                         <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">Boostez votre visibilité et décrochez le poste de vos rêves 3x plus vite.</p>
                         <div className="grid md:grid-cols-3 gap-6 mb-8 text-left">
                             <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                                 <div className="font-bold mb-2">Badge Vérifié</div>
                                 <p className="text-sm text-blue-200">Inspirez confiance aux recruteurs avec un profil certifié.</p>
                             </div>
                             <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                                 <div className="font-bold mb-2">Statistiques</div>
                                 <p className="text-sm text-blue-200">Voyez qui consulte votre profil et quand.</p>
                             </div>
                             <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                                 <div className="font-bold mb-2">Priorité</div>
                                 <p className="text-sm text-blue-200">Apparaissez en tête des résultats de recherche.</p>
                             </div>
                         </div>
                         <Button className="!bg-askool-accent hover:!bg-orange-500 !text-lg !px-8">S'abonner pour 2 000 F CFA / mois</Button>
                     </div>
                </div>
            );
         case 'settings':
            return (
                <div className="max-w-2xl mx-auto space-y-6">
                    <h2 className="text-2xl font-bold text-askool-blue">Paramètres du compte</h2>
                    <Card>
                        <h3 className="font-bold text-lg mb-4 border-b pb-2">Mes informations</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input type="email" defaultValue={user?.email} disabled className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-gray-100" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Nouveau mot de passe</label>
                                <input type="password" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                            </div>
                             <div className="flex justify-end">
                                <Button className="!py-2 !px-4">Mettre à jour</Button>
                            </div>
                        </div>
                    </Card>
                     <Card>
                        <h3 className="font-bold text-lg mb-4 border-b pb-2 text-red-600">Suppression</h3>
                        <p className="text-sm text-gray-600 mb-4">Si vous supprimez votre compte, toutes vos données seront perdues.</p>
                        <Button className="!bg-red-50 !text-red-700 !border-red-200 hover:!bg-red-100 !py-2">Supprimer mon compte</Button>
                    </Card>
                </div>
            );
        case 'dashboard':
        default:
            return (
                <div className="space-y-8">
                     {/* 1. Global Summary Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Stats Card */}
                        <Card className="lg:col-span-2 !p-6 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Icons.Home /> 
                            </div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-bold text-askool-blue">Résumé global</h2>
                                <Link to="/profil/educateur" className="text-xs font-semibold text-askool-accent hover:underline">Mettre à jour mon profil</Link>
                            </div>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                                    <p className="text-xs text-gray-500 font-medium">Candidatures</p>
                                    <p className="text-2xl font-bold text-askool-blue mt-1">{applications.length}</p>
                                </div>
                                <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                                    <p className="text-xs text-gray-500 font-medium">Acceptées</p>
                                    <p className="text-2xl font-bold text-green-600 mt-1">{applications.filter(a => a.status === 'Acceptée').length}</p>
                                </div>
                                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                                    <p className="text-xs text-gray-500 font-medium">En attente</p>
                                    <p className="text-2xl font-bold text-yellow-600 mt-1">{applications.filter(a => a.status === 'En attente').length}</p>
                                </div>
                                <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex flex-col justify-center items-center">
                                    <div className="flex text-yellow-400 space-x-0.5">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <svg key={s} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={s <= Math.round(stats.rating) ? "currentColor" : "none"} stroke="currentColor" className="w-4 h-4">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <p className="text-xs text-gray-500 font-medium mt-1">{stats.rating}/5</p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-600">Profil complété</span>
                                    <span className="font-bold text-askool-blue">{stats.completion}%</span>
                                </div>
                                <ProgressBar percentage={stats.completion} />
                            </div>
                        </Card>

                        {/* Premium Teaser (if free) or Stats (if premium) */}
                        <Card className="!p-0 relative overflow-hidden flex flex-col">
                            <div className="p-4 bg-gray-900 text-white flex justify-between items-center">
                                <h3 className="font-bold">Statistiques</h3>
                                <span className="bg-gray-700 text-xs px-2 py-1 rounded">Premium</span>
                            </div>
                            <div className="p-6 flex-1 relative">
                                {/* Blurred Content */}
                                <div className="space-y-4 filter blur-sm opacity-50 select-none">
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                    <div className="h-32 bg-gray-100 rounded flex items-end justify-between px-2 pb-2">
                                        <div className="w-4 bg-gray-300 h-1/3"></div>
                                        <div className="w-4 bg-gray-300 h-1/2"></div>
                                        <div className="w-4 bg-gray-300 h-3/4"></div>
                                        <div className="w-4 bg-gray-300 h-2/3"></div>
                                    </div>
                                </div>
                                
                                {/* Lock Overlay */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                                    <div className="bg-white p-3 rounded-full shadow-lg mb-3 text-askool-accent">
                                        <Icons.LockClosed />
                                    </div>
                                    <p className="text-gray-900 font-bold text-sm mb-1">Débloquez vos statistiques</p>
                                    <p className="text-gray-500 text-xs mb-3">Voyez qui consulte votre profil</p>
                                    <Button onClick={() => setActiveSection('premium')} variant="primary" className="!py-2 !px-4 !text-xs !bg-gray-900 hover:!bg-black">Passer au Premium</Button>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* 2. AI Recommendations */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-askool-blue flex items-center">
                                <Icons.Bolt /> <span className="ml-2">Offres recommandées pour vous</span>
                            </h2>
                            <button onClick={() => setActiveSection('offers')} className="text-sm text-askool-accent hover:underline">Voir tout</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {recommendedOffers.map((offer) => (
                                <div key={offer.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl font-bold text-gray-400">
                                                {offer.schoolName.charAt(0)}
                                            </div>
                                            <span className="bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-full border border-green-100">
                                                {offer.matchScore}% Match
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{offer.titre}</h3>
                                        <p className="text-sm text-gray-500 mb-3">{offer.schoolName}</p>
                                        
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">{offer.typeContrat}</span>
                                            <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">{offer.localisation}</span>
                                        </div>
                                    </div>
                                    <Button variant="secondary" className="w-full !py-2 !text-sm border-gray-200 hover:border-askool-blue" onClick={() => setSelectedOffer(offer)}>
                                        Voir l'offre
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 3. Recent Applications & Alerts */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Applications List */}
                        <Card className="lg:col-span-2 !p-0 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
                                <h3 className="font-bold text-askool-blue text-base">Candidatures récentes</h3>
                                <button onClick={() => setActiveSection('applications')} className="text-xs text-askool-accent hover:underline font-medium">Voir tout</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-gray-500 font-medium">
                                        <tr>
                                            <th className="px-6 py-3">Offre</th>
                                            <th className="px-6 py-3">École</th>
                                            <th className="px-6 py-3">Date</th>
                                            <th className="px-6 py-3">Statut</th>
                                            <th className="px-6 py-3 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {applications.slice(0, 5).map((app) => (
                                            <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-gray-900">{app.offerTitle}</td>
                                                <td className="px-6 py-4 text-gray-500">{app.schoolName}</td>
                                                <td className="px-6 py-4 text-gray-400 text-xs">{new Date(app.appliedAt).toLocaleDateString()}</td>
                                                <td className="px-6 py-4">
                                                    {getStatusBadge(app.status)}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button className="text-gray-400 hover:text-askool-blue font-medium text-xs">Détails</button>
                                                </td>
                                            </tr>
                                        ))}
                                        {applications.length === 0 && (
                                            <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Aucune candidature pour le moment.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </Card>

                        {/* Alerts & Quick Actions */}
                        <div className="space-y-6">
                            {/* Alerts */}
                            <Card className="!p-0">
                                <div className="px-5 py-3 border-b border-gray-100 bg-red-50/50 rounded-t-xl">
                                    <h3 className="font-bold text-red-800 text-sm flex items-center">
                                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                        Alertes & Rappels
                                    </h3>
                                </div>
                                <div className="divide-y divide-gray-50">
                                    {notifications.map((notif) => (
                                        <div key={notif.id} className="p-4 hover:bg-gray-50 transition-colors">
                                            <p className="text-sm text-gray-800 font-medium">{notif.message}</p>
                                            <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            {/* Quick Actions */}
                            <div className="grid grid-cols-2 gap-3">
                                <button className="p-3 bg-white border border-gray-200 rounded-xl hover:border-askool-blue hover:text-askool-blue transition-all text-gray-600 flex flex-col items-center justify-center gap-2 shadow-sm">
                                    <Icons.PaperAirplane />
                                    <span className="text-xs font-bold">Mettre à jour CV</span>
                                </button>
                                <button className="p-3 bg-white border border-gray-200 rounded-xl hover:border-askool-blue hover:text-askool-blue transition-all text-gray-600 flex flex-col items-center justify-center gap-2 shadow-sm">
                                    <Icons.Clock />
                                    <span className="text-xs font-bold">Disponibilités</span>
                                </button>
                                <button onClick={() => setActiveSection('offers')} className="p-3 bg-white border border-gray-200 rounded-xl hover:border-askool-blue hover:text-askool-blue transition-all text-gray-600 flex flex-col items-center justify-center gap-2 shadow-sm">
                                    <Icons.Briefcase />
                                    <span className="text-xs font-bold">Chercher Offre</span>
                                </button>
                                <button onClick={() => setActiveSection('settings')} className="p-3 bg-white border border-gray-200 rounded-xl hover:border-askool-blue hover:text-askool-blue transition-all text-gray-600 flex flex-col items-center justify-center gap-2 shadow-sm">
                                    <Icons.User />
                                    <span className="text-xs font-bold">Mon Profil</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
        
        {/* Sidebar (Desktop) */}
        <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col z-20">
            <div className="p-6 flex items-center gap-2">
                <div className="bg-gray-50 rounded-lg p-1">
                  <Logo className="h-8 w-8 text-askool-accent" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-askool-blue tracking-tight">ASKOOL</h2>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Espace Éducateur</p>
                </div>
            </div>
            
            <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                <SidebarItem icon={Icons.Home} label="Tableau de bord" active={activeSection === 'dashboard'} onClick={() => setActiveSection('dashboard')} />
                <SidebarItem icon={Icons.Briefcase} label="Offres disponibles" active={activeSection === 'offers'} onClick={() => setActiveSection('offers')} />
                <SidebarItem icon={Icons.PaperAirplane} label="Mes candidatures" active={activeSection === 'applications'} onClick={() => setActiveSection('applications')} />
                <SidebarItem icon={Icons.Chat} label="Messages" active={activeSection === 'messages'} onClick={() => setActiveSection('messages')} />
                <SidebarItem icon={Icons.User} label="Mon Profil" to="/profil/educateur" />
                <SidebarItem icon={Icons.Star} label="Premium" active={activeSection === 'premium'} onClick={() => setActiveSection('premium')} />
            </nav>

            <div className="p-4 border-t border-gray-100">
                 <SidebarItem icon={Icons.Cog} label="Paramètres" active={activeSection === 'settings'} onClick={() => setActiveSection('settings')} />
            </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col h-full overflow-hidden relative">
            
            {/* Header */}
            <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sm:px-8 z-10 shrink-0">
                <div className="flex items-center space-x-4">
                     {profile && (
                        <div className="flex items-center">
                            <div className="h-10 w-10 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-gray-100">
                                <img src={`https://ui-avatars.com/api/?name=${profile.nomComplet}&background=random`} alt={profile.nomComplet} className="h-full w-full object-cover" />
                            </div>
                            <div className="ml-3">
                                <h1 className="text-sm font-bold text-gray-900 flex items-center">
                                    {profile.nomComplet}
                                    <span className="ml-1 text-blue-500" title="Profil vérifié"><Icons.CheckBadge /></span>
                                </h1>
                                <p className="text-xs text-gray-500">{profile.matierePrincipale}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center space-x-4">
                    <button className="relative p-2 text-gray-400 hover:text-askool-blue transition-colors">
                        <Icons.Bell />
                        {notifications.length > 0 && <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>}
                    </button>
                    <Link to="/profil/educateur">
                        <Button variant="secondary" className="!py-2 !px-4 !text-sm hidden sm:flex">
                            Voir mon profil
                        </Button>
                    </Link>
                </div>
            </header>

            {/* Content Scrollable Area */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
               {renderContent()}
            </div>
        </main>

        {/* Offer Modal */}
        <Modal
          isOpen={!!selectedOffer}
          onClose={() => setSelectedOffer(null)}
          title={selectedOffer?.titre || 'Détails de l\'offre'}
          footer={
            <div className="flex justify-end space-x-3 w-full">
              <Button variant="secondary" onClick={() => setSelectedOffer(null)}>Fermer</Button>
              <Button 
                  onClick={() => selectedOffer && handleApply(selectedOffer.id)}
                  disabled={selectedOffer ? appliedOfferIds.has(selectedOffer.id) : false}
                  className={selectedOffer && appliedOfferIds.has(selectedOffer.id) ? "!bg-green-600 text-white" : ""}
              >
                  {selectedOffer && appliedOfferIds.has(selectedOffer.id) ? 'Candidature envoyée' : 'Postuler maintenant'}
              </Button>
            </div>
          }
        >
          {selectedOffer && (
            <div className="space-y-6">
                <div className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                    <div className="h-12 w-12 bg-askool-blue text-white rounded-lg flex items-center justify-center text-xl font-bold">
                        {selectedOffer.schoolName.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">{selectedOffer.schoolName}</h4>
                        <p className="text-gray-500 text-sm flex items-center"><Icons.MapPin /> <span className="ml-1">{selectedOffer.localisation}</span></p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500 uppercase font-semibold">Type de contrat</p>
                      <p className="font-medium text-gray-900">{selectedOffer.typeContrat}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500 uppercase font-semibold">Publiée le</p>
                      <p className="font-medium text-gray-900">{new Date(selectedOffer.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Description du poste</h4>
                  <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">
                    {selectedOffer.description}
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <h5 className="font-bold text-askool-blue text-sm mb-2">Pourquoi cette offre vous correspond ?</h5>
                    <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                        <li>Matière recherchée : <strong>{selectedOffer.schoolName.includes('Math') ? 'Mathématiques' : 'Votre spécialité'}</strong></li>
                        <li>Localisation proche de chez vous</li>
                        <li>Niveau d'expérience requis compatible</li>
                    </ul>
                </div>
            </div>
          )}
        </Modal>

    </div>
  );
};

export default DashboardEducateur;
