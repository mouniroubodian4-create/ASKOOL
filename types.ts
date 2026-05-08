export type UserRole = 'ecole' | 'educateur';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  profileCompleted: boolean;
}

export interface SchoolProfile {
  id: string;
  userId: string;
  nomEcole: string;
  typeEcole: 'primaire' | 'collège' | 'lycée' | 'supérieur' | 'université' | '';
  localisation: string;
  description: string;
  telephone?: string;
  siteWeb?: string;
}

export interface EducatorProfile {
  id: string;
  userId: string;
  nomComplet: string;
  matierePrincipale: string;
  niveauIntervention: 'primaire' | 'collège' | 'lycée' | 'supérieur' | '';
  localisation: string;
  anneesExperience: number;
  bio: string;
}

export interface JobOffer {
  id: string;
  schoolId: string;
  titre: string;
  typeContrat: string;
  localisation: string;
  description: string;
  createdAt: string;
}

export interface JobOfferWithSchool extends JobOffer {
    schoolName: string;
}

export interface Application {
    id: string;
    offerId: string;
    educatorId: string;
    status: 'En attente' | 'Acceptée' | 'Refusée';
    appliedAt: string;
    offerTitle?: string;
    schoolName?: string;
}

export interface ApplicationWithEducator extends Application {
    educatorName: string;
    educatorMatiere?: string;
    educatorNiveau?: string;
}
