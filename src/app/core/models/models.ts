export type ProfessionalStatus = 'En recherche d’emploi'|'En activité salariée'|'Entrepreneure'|'En stage'|'En formation complémentaire'|'Situation à confirmer';
export type SkillLevel = 'Débutante'|'Intermédiaire'|'Avancée'|'Experte';
export interface ProfessionalSkill { name:string; level:SkillLevel }
export type ExperienceType = 'Stage'|'Emploi'|'Apprentissage'|'Activité indépendante'|'Expérience pratique';
export interface ProfessionalExperience {
  id:string; organization:string; position:string; type:ExperienceType;
  startDate:string; endDate:string; current:boolean; description:string; skills:string[];
}
export interface EducationRecord {
  id:string; title:string; institution:string; year:number; diploma:string; certifications:string[];
}
export type AvailabilityStatus =
  'Disponible immédiatement'|'Disponible à partir d’une date'|'En activité'|
  'Recherche de stage'|'Recherche d’emploi'|'Recherche de commandes'|
  'Disponible pour des missions ponctuelles';
export interface Learner {
  id:string; matricule:string; firstName:string; lastName:string; email:string;
  school:string; specialty:string; year:number; city:string; status:ProfessionalStatus;
  verification:'Vérifiée'|'En attente'; publicProfile:boolean; showName:boolean; showPhoto:boolean;
  showSchool:boolean; showPortfolio:boolean; allowContact:boolean; photo:string;
  description:string; skills:ProfessionalSkill[]; qualifications:string[]; jobConfirmed:boolean;
  experiences?:ProfessionalExperience[]; education?:EducationRecord[];
  availability?:AvailabilityStatus; availableFrom?:string; showAvailability?:boolean; demo?:boolean;
}
export interface PortfolioItem { id:string; learnerId:string; title:string; description:string; specialty:string; skills:string[]; date:string; image:string; type?:string }
export interface Job { id:string; title:string; organization:string; specialty:string; contract:string; location:string; description:string; skills:string[]; published:boolean; publicationDate:string; deadline:string }
export interface Application { id:string; learnerId:string; jobId:string; status:'Envoyée'|'Consultée'|'Présélectionnée'|'Entretien programmé'|'Acceptée'|'Refusée'; note:string; date:string }
export interface Appointment { id:string; learnerId:string; date:string; time:string; type:string; organization:string; location:string; status:'Confirmé'|'Modifié'|'Annulé'; instructions:string; companyId?:string; requestId?:string; modalities?:'Présentiel'|'Visioconférence'; profiles?:string[] }
export interface Company {
  id:string;
  name:string;
  sector:string;
  contactName:string;
  contactRole:string;
  email:string;
  phone:string;
  city:string;
  address:string;
  website:string;
  description:string;
  logo:string;
  password:string;
  status:'En attente'|'Validé'|'Refusé'|'Suspendu';
}
export interface TalentSelection { companyId:string; learnerId:string; createdAt:string }
export type RecruitmentRequestStatus =
  'Brouillon'|'En attente de validation IFEF'|'En attente de l’accord des candidates'|
  'Profils transmis'|'Entretiens en cours'|'Clôturée'|'Refusée'|'Annulée';
export interface RecruitmentRequest {
  id:string;
  reference:string;
  companyId:string;
  subject:string;
  description:string;
  specialty:'Couture'|'Pâtisserie';
  contract:'CDI'|'CDD'|'Stage'|'Apprentissage'|'Mission'|'Autre';
  positions:number;
  city:string;
  desiredDate:string;
  additionalInfo:string;
  learnerIds:string[];
  status:RecruitmentRequestStatus;
  createdAt:string;
  updatedAt:string;
  comments:string[];
  history:RecruitmentRequestHistory[];
  learnerResponses:Record<string,'Acceptée'|'Refusée'|'En attente'>;
}
export interface RecruitmentRequestHistory {
  id:string;
  status:RecruitmentRequestStatus;
  date:string;
  description:string;
  actor:'Entreprise'|'IFEF'|'Candidate';
}
export interface MakherNotification {
  id:string;
  companyId?:string;
  learnerId?:string;
  title:string;
  message:string;
  date:string;
  read:boolean;
  link:string;
}
export interface Partner {
  id:string;
  name:string;
  description:string;
  website:string;
  type:string;
  logo:string;
  active:boolean;
}
