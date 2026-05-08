
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as api from '../services/api';
import { JobOffer, ApplicationWithEducator, SchoolProfile } from '../types';
import Button from '../components/Button';
import Card from '../components/Card';
import Modal from '../components/Modal';
import Logo from '../components/Logo';

// --- Icons ---
const Icons = {
  Dashboard: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>,
  Search: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>,
  Briefcase: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 003.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" /></svg>,
  Users: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>,
  Chat: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>,
  Star: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>,
  Cog: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 018.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.43.816 1.056.816 1.791a2.571 2.571 0 002.572 2.572v.005c0 .735-.32 1.36-.816 1.79-1.396 1.216-2.615 2.72-3.606 4.354-.316.516-.95.733-1.488.472l-.372-.182a1.087 1.087 0 01-.557-1.157 18.19 18.19 0 00-.312-3.805m-3.1-6.17a18.04 18.04 0 01-.312-3.805 1.087 1.087 0 01.557-1.157l.372-.182c.538-.261 1.172-.044 1.488.472 1.012 1.674 2.21 3.138 3.606 4.354M8.618 10.662A2.96 2.96 0 006.292 7.74" /></svg>,
  Bell: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0M3.124 7.5A8.969 8.969 0 015.292 3m13.416 0a8.969 8.969 0 012.168 4.5" /></svg>,
  CheckBadge: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-500"><path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.491 4.491 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" /></svg>,
  Plus: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>,
  ArrowRight: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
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

const StatWidget = ({ label, value, subtext, color = "blue" }: any) => (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
        <p className="text-gray-500 text-sm font-medium">{label}</p>
        <div className="mt-2 flex items-baseline">
            <span className={`text-3xl font-bold text-askool-${color === 'orange' ? 'accent' : 'blue'}`}>{value}</span>
        </div>
        {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
    </div>
);

const ActivityChart = () => (
    <div className="h-32 flex items-end space-x-2 mt-4">
        {[40, 70, 45, 90, 60, 85, 50].map((h, i) => (
            <div key={i} className="flex-1 bg-blue-100 rounded-t-md relative group">
                 <div className="absolute bottom-0 w-full bg-askool-blue rounded-t-md transition-all duration-500" style={{ height: `${h}%` }}></div>
                 <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded transition-opacity">
                    {h}
                 </div>
            </div>
        ))}
    </div>
);

const DashboardEcole: React.FC = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState<SchoolProfile | null>(null);
    const [offers, setOffers] = useState<any[]>([]);
    const [applications, setApplications] = useState<ApplicationWithEducator[]>([]);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [notifications, setNotifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeSection, setActiveSection] = useState('dashboard');
    const [selectedApplication, setSelectedApplication] = useState<ApplicationWithEducator | null>(null);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const [profileData, offersData, appsData, recsData, notifsData] = await Promise.all([
                api.getSchoolProfile(),
                api.getSchoolOffers(),
                api.getSchoolApplications(),
                api.getRecommendedEducators(),
                api.getNotifications()
            ]);
            
            setProfile(profileData);
            setOffers(offersData);
            setApplications(appsData);
            setRecommendations(recsData);
            setNotifications(notifsData);

        } catch (error) {
            console.error("Dashboard data fetch error", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (loading) {
        return <div className="flex justify-center items-center h-screen bg-gray-50"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-askool-blue"></div></div>;
    }

    const renderContent = () => {
        switch (activeSection) {
            case 'search':
                return (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                             <h2 className="text-2xl font-bold text-askool-blue">Rechercher des éducateurs</h2>
                             <div className="flex space-x-2">
                                <input type="text" placeholder="Matière, niveau, nom..." className="px-4 py-2 border border-gray-300 rounded-lg text-sm w-64" />
                                <Button className="!py-2">Rechercher</Button>
                             </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                             {/* Mock Search Results reusing recommendations data */}
                             {[...recommendations, ...recommendations].map((rec, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                                    <div className="flex items-center space-x-4 mb-4">
                                        <img src={rec.img} alt={rec.name} className="h-14 w-14 rounded-full" />
                                        <div>
                                            <h4 className="font-bold text-gray-900">{rec.name}</h4>
                                            <p className="text-sm text-gray-500">{rec.subject}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">{rec.level}</span>
                                        <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded">Dakar</span>
                                        <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded font-semibold">{rec.matchScore}% Match</span>
                                    </div>
                                    <Button variant="secondary" className="w-full !py-2">Voir le profil</Button>
                                </div>
                             ))}
                        </div>
                    </div>
                );
            case 'offers':
                return (
                    <div className="space-y-6">
                         <div className="flex justify-between items-center">
                             <h2 className="text-2xl font-bold text-askool-blue">Mes offres d'emploi</h2>
                             <Link to="/publier-offre"><Button className="!py-2"><Icons.Plus /> <span className="ml-2">Nouvelle offre</span></Button></Link>
                        </div>
                        <Card className="!p-0 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-left text-sm whitespace-nowrap">
                                        <thead className="bg-gray-50 text-gray-500 font-medium">
                                            <tr>
                                                <th className="px-6 py-3">Titre</th>
                                                <th className="px-6 py-3">Statut</th>
                                                <th className="px-6 py-3 text-center">Candidats</th>
                                                <th className="px-6 py-3">Date</th>
                                                <th className="px-6 py-3 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {offers.map((offer) => (
                                                <tr key={offer.id} className="hover:bg-gray-50/50 transition-colors">
                                                    <td className="px-6 py-4 font-medium text-gray-900">{offer.titre}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${offer.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                            {offer.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <span className="font-bold text-askool-blue">{offer.candidatesCount || 0}</span>
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-500">{new Date(offer.createdAt).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button className="text-gray-400 hover:text-askool-blue font-medium">Modifier</button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {offers.length === 0 && (
                                                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Aucune offre publiée.</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </Card>
                    </div>
                );
            case 'applications':
                return (
                     <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-askool-blue">Gestion des candidatures</h2>
                        <Card className="!p-0 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-left text-sm">
                                        <thead className="bg-gray-50 text-gray-500 font-medium">
                                            <tr>
                                                <th className="px-6 py-3">Candidat</th>
                                                <th className="px-6 py-3">Offre</th>
                                                <th className="px-6 py-3">Date</th>
                                                <th className="px-6 py-3">Statut</th>
                                                <th className="px-6 py-3 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {applications.map((app) => (
                                                <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center">
                                                            <div className="h-10 w-10 flex-shrink-0">
                                                                <img className="h-10 w-10 rounded-full object-cover" src={`https://ui-avatars.com/api/?name=${app.educatorName}&background=random`} alt="" />
                                                            </div>
                                                            <div className="ml-4">
                                                                <div className="font-medium text-gray-900">{app.educatorName}</div>
                                                                <div className="text-gray-500 text-xs">{app.educatorMatiere}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-gray-900 text-xs font-semibold bg-gray-100 px-2 py-1 rounded inline-block">
                                                            {app.offerTitle}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-500 text-xs">{new Date(app.appliedAt).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">
                                                         <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${app.status === 'Acceptée' ? 'bg-green-100 text-green-800' : app.status === 'Refusée' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                            {app.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right space-x-2">
                                                        <button onClick={() => setSelectedApplication(app)} className="text-askool-blue hover:text-blue-700 font-medium text-xs bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">Gérer</button>
                                                    </td>
                                                </tr>
                                            ))}
                                             {applications.length === 0 && (
                                                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Aucune candidature reçue.</td></tr>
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
                                <h3 className="text-lg font-medium text-gray-900">Aucune conversation sélectionnée</h3>
                                <p className="text-gray-500 mt-2">Commencez à échanger avec des candidats pour voir vos messages ici.</p>
                            </div>
                        </div>
                    </div>
                );
            case 'settings':
                return (
                    <div className="max-w-2xl mx-auto space-y-6">
                        <h2 className="text-2xl font-bold text-askool-blue">Paramètres de l'école</h2>
                        <Card>
                            <h3 className="font-bold text-lg mb-4 border-b pb-2">Informations générales</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Nom de l'établissement</label>
                                    <input type="text" defaultValue={profile?.nomEcole} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea rows={3} defaultValue={profile?.description} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                                </div>
                                <div className="flex justify-end">
                                    <Button className="!py-2 !px-4">Enregistrer les modifications</Button>
                                </div>
                            </div>
                        </Card>
                         <Card>
                            <h3 className="font-bold text-lg mb-4 border-b pb-2 text-red-600">Zone de danger</h3>
                            <p className="text-sm text-gray-600 mb-4">Ces actions sont irréversibles.</p>
                            <Button className="!bg-red-50 !text-red-700 !border-red-200 hover:!bg-red-100 !py-2">Supprimer le compte</Button>
                        </Card>
                    </div>
                );
            case 'dashboard':
            default:
                return (
                    <>
                    {/* Stats Summary Section */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                        <StatWidget label="Offres publiées" value={offers.length} subtext="+2 ce mois-ci" />
                        <StatWidget label="Candidatures" value={applications.length} subtext="12 en attente" color="orange" />
                        <StatWidget label="Vues totales" value="1,240" subtext="+18% vs semaine dernière" />
                        <StatWidget label="Profil complet" value="100%" subtext="Votre profil est optimisé" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                        
                        {/* Block 1 & 4: Charts & Alerts (Left 2/3) */}
                        <div className="lg:col-span-2 space-y-8">
                            
                            {/* Charts & Trends */}
                            <Card className="!p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-bold text-askool-blue text-lg">Activité des candidatures</h3>
                                    <select className="text-xs border-gray-300 rounded-md text-gray-500 bg-gray-50 px-2 py-1">
                                        <option>7 derniers jours</option>
                                        <option>30 derniers jours</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-2">Candidatures reçues</p>
                                        <div className="flex items-baseline space-x-2 mb-4">
                                            <span className="text-2xl font-bold text-gray-900">48</span>
                                            <span className="text-green-500 text-xs font-semibold">+12%</span>
                                        </div>
                                        <ActivityChart />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="text-sm font-semibold text-askool-blue">Taux de match</span>
                                                <span className="text-sm font-bold text-askool-blue">85%</span>
                                            </div>
                                            <div className="w-full bg-blue-200 rounded-full h-2">
                                                <div className="bg-askool-blue h-2 rounded-full" style={{ width: '85%' }}></div>
                                            </div>
                                            <p className="text-xs text-blue-400 mt-2">La pertinence des candidats est élevée.</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Offres les plus vues</h4>
                                            <ul className="space-y-2">
                                                {offers.slice(0, 2).map((o, i) => (
                                                    <li key={i} className="flex justify-between text-xs">
                                                        <span className="text-gray-600 truncate max-w-[150px]">{o.titre}</span>
                                                        <span className="font-bold text-gray-900">{o.views} vues</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            {/* Block 2: Published Offers (Preview) */}
                            <Card className="!p-0 overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-bold text-askool-blue text-lg">Offres publiées (Récents)</h3>
                                    <button onClick={() => setActiveSection('offers')} className="text-sm text-askool-accent font-medium hover:underline">Voir tout</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-left text-sm whitespace-nowrap">
                                        <thead className="bg-gray-50 text-gray-500 font-medium">
                                            <tr>
                                                <th className="px-6 py-3">Titre</th>
                                                <th className="px-6 py-3">Statut</th>
                                                <th className="px-6 py-3 text-center">Candidats</th>
                                                <th className="px-6 py-3 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {offers.slice(0, 3).map((offer) => (
                                                <tr key={offer.id} className="hover:bg-gray-50/50 transition-colors">
                                                    <td className="px-6 py-4 font-medium text-gray-900">{offer.titre}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${offer.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                            {offer.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <div className="flex -space-x-2 overflow-hidden justify-center">
                                                            {[...Array(Math.min(3, offer.candidatesCount || 0))].map((_, i) => (
                                                                <img key={i} className="inline-block h-6 w-6 rounded-full ring-2 ring-white" src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt=""/>
                                                            ))}
                                                            {(offer.candidatesCount || 0) > 3 && <div className="h-6 w-6 rounded-full bg-gray-100 ring-2 ring-white flex items-center justify-center text-[10px] text-gray-500">+{offer.candidatesCount - 3}</div>}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button className="text-gray-400 hover:text-askool-blue font-medium">Modifier</button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {offers.length === 0 && (
                                                <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">Aucune offre récente.</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </Card>

                             {/* Block 3: Applications (Preview) */}
                             <Card className="!p-0 overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-bold text-askool-blue text-lg">Dernières candidatures</h3>
                                    <button onClick={() => setActiveSection('applications')} className="text-sm text-askool-accent font-medium hover:underline">Gérer tout</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-left text-sm">
                                        <tbody className="divide-y divide-gray-100">
                                            {applications.slice(0, 5).map((app) => (
                                                <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center">
                                                            <div className="h-10 w-10 flex-shrink-0">
                                                                <img className="h-10 w-10 rounded-full object-cover" src={`https://ui-avatars.com/api/?name=${app.educatorName}&background=random`} alt="" />
                                                            </div>
                                                            <div className="ml-4">
                                                                <div className="font-medium text-gray-900">{app.educatorName}</div>
                                                                <div className="text-gray-500 text-xs">{app.educatorMatiere} • {app.educatorNiveau}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-gray-900 text-xs font-semibold bg-gray-100 px-2 py-1 rounded inline-block">
                                                            {app.offerTitle}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-right space-x-2">
                                                        <button onClick={() => setSelectedApplication(app)} className="text-askool-blue hover:text-blue-700 font-medium text-xs bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">Voir Profil</button>
                                                    </td>
                                                </tr>
                                            ))}
                                             {applications.length === 0 && (
                                                <tr><td colSpan={3} className="px-6 py-8 text-center text-gray-500">Aucune candidature récente.</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </Card>

                        </div>

                        {/* Right Column (Sidebar Widgets) */}
                        <div className="space-y-8">
                            
                            {/* Block 6: Alerts & Notifications */}
                            <Card className="!p-0">
                                <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
                                    <h3 className="font-bold text-gray-800 text-base">Notifications</h3>
                                </div>
                                <div className="divide-y divide-gray-50">
                                    {notifications.map(notif => (
                                        <div key={notif.id} className="p-4 hover:bg-gray-50 transition-colors flex items-start space-x-3">
                                            <div className="flex-shrink-0 mt-0.5">
                                                {notif.type === 'candidature' ? <div className="h-2 w-2 rounded-full bg-blue-500"></div> : 
                                                 notif.type === 'system' ? <div className="h-2 w-2 rounded-full bg-yellow-500"></div> :
                                                 <div className="h-2 w-2 rounded-full bg-green-500"></div>}
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-700 leading-snug">{notif.message}</p>
                                                <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {notifications.length === 0 && <p className="p-4 text-sm text-gray-500 text-center">Rien à signaler.</p>}
                                </div>
                            </Card>

                            {/* Block 1: Recommendations */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-askool-blue text-lg">Profils recommandés</h3>
                                    <button onClick={() => setActiveSection('search')} className="text-xs text-askool-accent hover:underline">Tout voir</button>
                                </div>
                                <div className="space-y-4">
                                    {recommendations.map(rec => (
                                        <div key={rec.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <img src={rec.img} alt={rec.name} className="h-12 w-12 rounded-full" />
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 text-sm">{rec.name}</h4>
                                                        <p className="text-xs text-gray-500">{rec.subject}</p>
                                                    </div>
                                                </div>
                                                <div className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-100">
                                                    {rec.matchScore}% Match
                                                </div>
                                            </div>
                                            <div className="mt-4 flex items-center justify-between">
                                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{rec.level}</span>
                                                <button onClick={() => setActiveSection('search')} className="text-xs font-medium text-askool-blue group-hover:underline flex items-center">
                                                    Voir profil <Icons.ArrowRight />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                             {/* Block 5: Quick Actions */}
                             <Card>
                                <h3 className="font-bold text-askool-blue mb-4 text-sm uppercase tracking-wide">Actions Rapides</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <Link to="/publier-offre" className="flex flex-col items-center justify-center p-3 bg-askool-blue/5 rounded-lg border border-askool-blue/10 hover:bg-askool-blue/10 transition-colors">
                                        <div className="text-askool-blue mb-2"><Icons.Plus /></div>
                                        <span className="text-xs font-bold text-askool-blue text-center">Publier</span>
                                    </Link>
                                    <button onClick={() => setActiveSection('search')} className="flex flex-col items-center justify-center p-3 bg-askool-accent/5 rounded-lg border border-askool-accent/10 hover:bg-askool-accent/10 transition-colors">
                                        <div className="text-askool-accent mb-2"><Icons.Search /></div>
                                        <span className="text-xs font-bold text-askool-accent text-center">Chercher</span>
                                    </button>
                                    <button onClick={() => setActiveSection('offers')} className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                                        <div className="text-gray-600 mb-2"><Icons.Briefcase /></div>
                                        <span className="text-xs font-bold text-gray-600 text-center">Historique</span>
                                    </button>
                                    <button onClick={() => setActiveSection('settings')} className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                                        <div className="text-gray-600 mb-2"><Icons.Cog /></div>
                                        <span className="text-xs font-bold text-gray-600 text-center">Profil</span>
                                    </button>
                                </div>
                            </Card>

                        </div>
                    </div>
                    </>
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
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Espace École</p>
                    </div>
                </div>
                
                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                    <SidebarItem icon={Icons.Dashboard} label="Vue d'ensemble" active={activeSection === 'dashboard'} onClick={() => setActiveSection('dashboard')} />
                    <SidebarItem icon={Icons.Search} label="Rechercher éducateurs" active={activeSection === 'search'} onClick={() => setActiveSection('search')} />
                    <SidebarItem icon={Icons.Briefcase} label="Mes offres" active={activeSection === 'offers'} onClick={() => setActiveSection('offers')} />
                    <SidebarItem icon={Icons.Users} label="Candidatures" active={activeSection === 'applications'} onClick={() => setActiveSection('applications')} />
                    <SidebarItem icon={Icons.Chat} label="Messages" active={activeSection === 'messages'} onClick={() => setActiveSection('messages')} />
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <div className="bg-gradient-to-r from-askool-blue to-blue-800 rounded-xl p-4 text-white shadow-lg relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
                        <div className="relative z-10">
                            <h4 className="font-bold text-sm">Passer Premium</h4>
                            <p className="text-xs text-blue-200 mt-1 mb-3">Débloquez toutes les fonctionnalités.</p>
                            <button className="text-xs bg-white text-askool-blue px-3 py-1.5 rounded-md font-bold">Voir les offres</button>
                        </div>
                        <div className="absolute -right-4 -bottom-4 bg-white/10 w-24 h-24 rounded-full group-hover:scale-110 transition-transform"></div>
                    </div>
                     <div className="mt-4">
                        <SidebarItem icon={Icons.Cog} label="Paramètres" active={activeSection === 'settings'} onClick={() => setActiveSection('settings')} />
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sm:px-8 z-10 shrink-0">
                    <div className="flex items-center space-x-4">
                        <div className="md:hidden">
                            {/* Mobile Menu Trigger (Simplified) */}
                            <button className="text-gray-500" onClick={() => setActiveSection('dashboard')}><Icons.Dashboard /></button>
                        </div>
                         {profile && (
                            <div className="flex items-center">
                                <div className="h-10 w-10 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                    <img src={`https://ui-avatars.com/api/?name=${profile.nomEcole}&background=random`} alt={profile.nomEcole} className="h-full w-full object-cover" />
                                </div>
                                <div className="ml-3">
                                    <h1 className="text-sm font-bold text-gray-900 flex items-center">
                                        {profile.nomEcole}
                                        <span className="ml-1" title="École vérifiée"><Icons.CheckBadge /></span>
                                    </h1>
                                    <p className="text-xs text-gray-500">{profile.typeEcole} • {profile.localisation}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="relative p-2 text-gray-400 hover:text-askool-blue transition-colors">
                            <Icons.Bell />
                            {notifications.length > 0 && <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>}
                        </button>
                        <Link to="/publier-offre">
                            <Button variant="primary" className="!py-2 !px-4 !text-sm flex items-center shadow-none hover:shadow-lg transform-none hover:-translate-y-0.5">
                                <span className="mr-2"><Icons.Plus /></span> Publier
                            </Button>
                        </Link>
                    </div>
                </header>

                {/* Dashboard Content Scrollable Area */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                   {renderContent()}
                </div>
            </main>

            {/* Application Detail Modal (Existing Functionality, styled) */}
            <Modal
                isOpen={!!selectedApplication}
                onClose={() => setSelectedApplication(null)}
                title="Détails de la candidature"
                footer={
                    <div className="flex justify-end space-x-3 w-full">
                        <Button variant="secondary" onClick={() => setSelectedApplication(null)} className="!py-2">Fermer</Button>
                        <div className="flex space-x-2">
                             <Button className="!bg-red-50 !text-red-700 !border-red-200 hover:!bg-red-100 !py-2 !shadow-none">Refuser</Button>
                             <Button className="!bg-green-600 hover:!bg-green-700 !py-2 !shadow-none">Accepter le profil</Button>
                        </div>
                    </div>
                }
            >
                {selectedApplication && (
                    <div className="flex flex-col items-center text-center">
                        <img className="h-24 w-24 rounded-full object-cover mb-4 ring-4 ring-gray-100" src={`https://ui-avatars.com/api/?name=${selectedApplication.educatorName}&background=random`} alt="" />
                        <h3 className="text-xl font-bold text-gray-900">{selectedApplication.educatorName}</h3>
                        <p className="text-gray-500 mb-6">{selectedApplication.educatorMatiere} • {selectedApplication.educatorNiveau}</p>
                        
                        <div className="w-full bg-gray-50 p-4 rounded-xl text-left border border-gray-100">
                             <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Informations de candidature</h4>
                             <div className="grid grid-cols-2 gap-4 text-sm">
                                 <div>
                                     <p className="text-gray-500">Poste visé</p>
                                     <p className="font-semibold text-gray-900">{selectedApplication.offerTitle}</p>
                                 </div>
                                 <div>
                                     <p className="text-gray-500">Date</p>
                                     <p className="font-semibold text-gray-900">{new Date(selectedApplication.appliedAt).toLocaleDateString()}</p>
                                 </div>
                                 <div>
                                     <p className="text-gray-500">Statut</p>
                                     <p className="font-semibold text-askool-blue">{selectedApplication.status}</p>
                                 </div>
                             </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default DashboardEcole;
