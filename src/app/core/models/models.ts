export type ProfessionalStatus = 'En recherche d’emploi'|'En activité salariée'|'Entrepreneure'|'En stage'|'En formation complémentaire'|'Situation à confirmer';
export interface Learner {
  id:string; matricule:string; firstName:string; lastName:string; email:string;
  school:string; specialty:string; year:number; city:string; status:ProfessionalStatus;
  verification:'Vérifiée'|'En attente'; publicProfile:boolean; showName:boolean; showPhoto:boolean;
  showSchool:boolean; showPortfolio:boolean; allowContact:boolean; photo:string;
  description:string; skills:string[]; qualifications:string[]; jobConfirmed:boolean;
}
export interface PortfolioItem { id:string; learnerId:string; title:string; description:string; specialty:string; skills:string[]; date:string; image:string }
export interface Job { id:string; title:string; organization:string; specialty:string; contract:string; location:string; description:string; skills:string[]; published:boolean; publicationDate:string; deadline:string }
export interface Application { id:string; learnerId:string; jobId:string; status:'Envoyée'|'Consultée'|'Présélectionnée'|'Entretien programmé'|'Acceptée'|'Refusée'; note:string; date:string }
export interface Appointment { id:string; learnerId:string; date:string; time:string; type:string; organization:string; location:string; status:'Confirmé'|'Modifié'|'Annulé'; instructions:string }
export interface Company {
  id:string;
  name:string;
  sector:string;
  contactName:string;
  email:string;
  phone:string;
  city:string;
  status:'En attente'|'Validé'|'Refusé'|'Suspendu';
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
