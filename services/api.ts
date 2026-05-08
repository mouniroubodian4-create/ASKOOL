
// @ts-nocheck
// This is a MOCKED API service to simulate backend interactions for the React app.
// It uses localStorage to persist data. In a real application, this would be replaced
// with actual HTTP requests to a Node.js/Express backend.

import { User, UserRole, SchoolProfile, EducatorProfile, JobOfferWithSchool, Application, ApplicationWithEducator } from '../types';

const MOCK_DELAY = 500;

// Helper to simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// --- Database Initialization ---
const initializeDB = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
  }
  if (!localStorage.getItem('school_profiles')) {
    localStorage.setItem('school_profiles', JSON.stringify([]));
  }
  if (!localStorage.getItem('educator_profiles')) {
    localStorage.setItem('educator_profiles', JSON.stringify([]));
  }
  if (!localStorage.getItem('job_offers')) {
    localStorage.setItem('job_offers', JSON.stringify([]));
  }
  if (!localStorage.getItem('applications')) {
    localStorage.setItem('applications', JSON.stringify([]));
  }
};

initializeDB();

// --- Auth Endpoints ---

export const register = async (email: string, password: string, role: UserRole) => {
  await delay(MOCK_DELAY);
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  if (users.find(u => u.email === email)) {
    throw new Error('Un utilisateur avec cet email existe déjà.');
  }

  const newUser = {
    id: `user_${Date.now()}`,
    email,
    password, // In a real app, this would be hashed
    role,
    profileCompleted: false,
  };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  const token = `mock_token_${newUser.id}`;
  localStorage.setItem('token', token);

  return { token, user: { id: newUser.id, email: newUser.email, role: newUser.role, profileCompleted: newUser.profileCompleted } };
};

export const login = async (email: string, password: string) => {
  await delay(MOCK_DELAY);
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    throw new Error('Email ou mot de passe incorrect.');
  }

  const token = `mock_token_${user.id}`;
  localStorage.setItem('token', token);

  return { token, user: { id: user.id, email: user.email, role: user.role, profileCompleted: user.profileCompleted } };
};

export const getMe = async (): Promise<User> => {
  await delay(MOCK_DELAY / 2);
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Non authentifié.');

  const userId = token.replace('mock_token_', '');
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.id === userId);
  
  if (!user) throw new Error('Utilisateur non trouvé.');
  
  return { id: user.id, email: user.email, role: user.role, profileCompleted: user.profileCompleted };
};


// --- Profile Endpoints ---

const getCurrentUserId = () => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('Non authentifié.');
    return token.replace('mock_token_', '');
}

export const updateUserInStorage = (updatedUser: User) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === updatedUser.id);
    if(userIndex > -1) {
        users[userIndex] = {...users[userIndex], ...updatedUser};
        localStorage.setItem('users', JSON.stringify(users));
    }
}


export const updateSchoolProfile = async (profileData: Omit<SchoolProfile, 'id' | 'userId'>) => {
    await delay(MOCK_DELAY);
    const userId = getCurrentUserId();
    const profiles = JSON.parse(localStorage.getItem('school_profiles') || '[]');
    
    const existingProfileIndex = profiles.findIndex(p => p.userId === userId);

    if(existingProfileIndex > -1) {
        profiles[existingProfileIndex] = { ...profiles[existingProfileIndex], ...profileData };
    } else {
        const newProfile = { id: `school_${Date.now()}`, userId, ...profileData };
        profiles.push(newProfile);
    }

    localStorage.setItem('school_profiles', JSON.stringify(profiles));

    // Update user's completion status
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    if(userIndex > -1) {
        users[userIndex].profileCompleted = true;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    return profiles.find(p => p.userId === userId);
}


export const updateEducatorProfile = async (profileData: Omit<EducatorProfile, 'id' | 'userId'>) => {
    await delay(MOCK_DELAY);
    const userId = getCurrentUserId();
    const profiles = JSON.parse(localStorage.getItem('educator_profiles') || '[]');

    const existingProfileIndex = profiles.findIndex(p => p.userId === userId);

    if(existingProfileIndex > -1) {
        profiles[existingProfileIndex] = { ...profiles[existingProfileIndex], ...profileData };
    } else {
        const newProfile = { id: `educator_${Date.now()}`, userId, ...profileData };
        profiles.push(newProfile);
    }
    
    localStorage.setItem('educator_profiles', JSON.stringify(profiles));

    // Update user's completion status
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    if(userIndex > -1) {
        users[userIndex].profileCompleted = true;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    return profiles.find(p => p.userId === userId);
}

export const getEducatorProfile = async (): Promise<EducatorProfile> => {
    await delay(MOCK_DELAY / 2);
    const userId = getCurrentUserId();
    const profiles = JSON.parse(localStorage.getItem('educator_profiles') || '[]');
    const profile = profiles.find(p => p.userId === userId);
    if (!profile) throw new Error("Profil d'éducateur non trouvé.");
    return profile;
}

export const getSchoolProfile = async (): Promise<SchoolProfile> => {
    await delay(MOCK_DELAY / 2);
    const userId = getCurrentUserId();
    const profiles = JSON.parse(localStorage.getItem('school_profiles') || '[]');
    const profile = profiles.find(p => p.userId === userId);
    if (!profile) throw new Error("Profil d'école non trouvé.");
    return profile;
}

// --- Job Offer Endpoints ---

export const publishOffer = async (offerData) => {
    await delay(MOCK_DELAY);
    const schoolId = getCurrentUserId();
    const offers = JSON.parse(localStorage.getItem('job_offers') || '[]');

    const newOffer = {
        id: `offer_${Date.now()}`,
        schoolId,
        ...offerData,
        createdAt: new Date().toISOString(),
        status: 'Active', // Active, Closed, Draft
        views: 0
    };

    offers.push(newOffer);
    localStorage.setItem('job_offers', JSON.stringify(offers));

    return newOffer;
};

export const getJobOffers = async (): Promise<JobOfferWithSchool[]> => {
    await delay(MOCK_DELAY);
    const offers = JSON.parse(localStorage.getItem('job_offers') || '[]');
    const schoolProfiles = JSON.parse(localStorage.getItem('school_profiles') || '[]');

    return offers.map(offer => {
        const school = schoolProfiles.find(s => s.userId === offer.schoolId);
        return {
            ...offer,
            schoolName: school ? school.nomEcole : "École inconnue",
        };
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export const getSchoolOffers = async () => {
    await delay(MOCK_DELAY);
    const schoolId = getCurrentUserId();
    const allOffers = JSON.parse(localStorage.getItem('job_offers') || '[]');
    // Enrich with dummy views data if missing
    return allOffers.filter(offer => offer.schoolId === schoolId).map(o => ({
        ...o,
        status: o.status || 'Active',
        views: o.views || Math.floor(Math.random() * 50) + 10,
        candidatesCount: Math.floor(Math.random() * 8)
    }));
}

// --- Application Endpoints ---

export const applyToOffer = async (offerId: string): Promise<Application> => {
    await delay(MOCK_DELAY);
    const educatorId = getCurrentUserId();
    const applications: Application[] = JSON.parse(localStorage.getItem('applications') || '[]');

    const hasApplied = applications.some(app => app.educatorId === educatorId && app.offerId === offerId);
    if (hasApplied) {
        throw new Error("Vous avez déjà postulé à cette offre.");
    }

    const newApplication: Application = {
        id: `app_${Date.now()}`,
        offerId,
        educatorId,
        status: 'En attente',
        appliedAt: new Date().toISOString(),
    };

    applications.push(newApplication);
    localStorage.setItem('applications', JSON.stringify(applications));

    return newApplication;
}

export const getEducatorApplications = async (): Promise<Application[]> => {
    await delay(MOCK_DELAY);
    const educatorId = getCurrentUserId();
    const applications: Application[] = JSON.parse(localStorage.getItem('applications') || '[]');
    const offers = JSON.parse(localStorage.getItem('job_offers') || '[]');
    const schoolProfiles = JSON.parse(localStorage.getItem('school_profiles') || '[]');
    
    const educatorApps = applications.filter(app => app.educatorId === educatorId);

    return educatorApps.map(app => {
        const offer = offers.find(o => o.id === app.offerId);
        if (!offer) return app;

        const school = schoolProfiles.find(s => s.userId === offer.schoolId);
        return {
            ...app,
            offerTitle: offer.titre,
            schoolName: school ? school.nomEcole : 'École inconnue',
        };
    }).sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));
}

export const getSchoolApplications = async (): Promise<ApplicationWithEducator[]> => {
    await delay(MOCK_DELAY);
    const schoolId = getCurrentUserId();
    const schoolOffers = await getSchoolOffers();
    const schoolOfferIds = new Set(schoolOffers.map(o => o.id));

    const allApplications: Application[] = JSON.parse(localStorage.getItem('applications') || '[]');
    const educatorProfiles: EducatorProfile[] = JSON.parse(localStorage.getItem('educator_profiles') || '[]');

    const schoolApplications = allApplications.filter(app => schoolOfferIds.has(app.offerId));

    return schoolApplications.map(app => {
        const educator = educatorProfiles.find(p => p.userId === app.educatorId);
        const offer = schoolOffers.find(o => o.id === app.offerId);
        return {
            ...app,
            educatorName: educator ? educator.nomComplet : 'Éducateur inconnu',
            educatorMatiere: educator ? educator.matierePrincipale : 'N/A',
            educatorNiveau: educator ? educator.niveauIntervention : 'N/A',
            offerTitle: offer ? offer.titre : 'Offre inconnue',
        }
    }).sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));
}


// --- New Dashboard Mock Data ---

export const getRecommendedEducators = async () => {
    await delay(MOCK_DELAY);
    // Return dummy recommended educators
    return [
        { id: 1, name: "Fatou Diop", subject: "Mathématiques", level: "Lycée", matchScore: 98, img: "https://ui-avatars.com/api/?name=Fatou+Diop&background=random" },
        { id: 2, name: "Cheikh DIOP", subject: "Physique-Chimie", level: "Collège", matchScore: 95, img: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80" },
        { id: 3, name: "Amina Sow", subject: "Français", level: "Primaire", matchScore: 89, img: "https://ui-avatars.com/api/?name=Amina+Sow&background=random" },
    ];
};

export const getNotifications = async () => {
    await delay(MOCK_DELAY / 2);
    return [
        { id: 1, type: "candidature", message: "Nouvelle candidature de Paul Ndiaye pour 'Prof de Maths'", time: "2 min" },
        { id: 2, type: "system", message: "Votre offre 'Instituteur CP' expire bientôt", time: "2h" },
        { id: 3, type: "match", message: "Un profil correspondant à votre recherche a été trouvé", time: "1j" },
    ];
};

export const getMessages = async () => {
    await delay(MOCK_DELAY / 2);
    return [
        { id: 1, from: "Moussa Fall", subject: "Question sur le poste", unread: true },
        { id: 2, from: "Sophie Diouf", subject: "Disponibilité entretien", unread: false },
    ];
};

export const getEducatorStats = async () => {
    await delay(MOCK_DELAY);
    return {
        profileViews: 142,
        searchAppearances: 89,
        applicationClicks: 24,
        rating: 4.8,
        totalReviews: 12,
        premium: false, // Toggle to true to test premium UI
        completion: 85
    };
}

export const getRecommendedOffers = async () => {
    await delay(MOCK_DELAY);
    const offers = await getJobOffers();
    // Enrich with match score
    return offers.slice(0, 4).map(o => ({
        ...o,
        matchScore: Math.floor(Math.random() * 20) + 80 // 80-99%
    }));
}

export const getEducatorNotifications = async () => {
    await delay(MOCK_DELAY);
    return [
        { id: 1, type: "offer", message: "Nouvelle offre 'Prof de Maths' correspondant à votre profil", time: "1h" },
        { id: 2, type: "view", message: "L'École Internationale de Dakar a consulté votre profil", time: "3h" },
        { id: 3, type: "action", message: "Complétez votre CV pour atteindre 100%", time: "1j" },
    ];
};
