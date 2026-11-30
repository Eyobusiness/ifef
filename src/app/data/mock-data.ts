import { Learner, PortfolioItem, Job, Application, Appointment } from '../core/models/models';

const names = [
  ['Aïcha','Koné'],['Mariam','Traoré'],['Fatou','Bamba'],['Nadine','Soro'],['Grace','Yao'],
  ['Kadiatou','Cissé'],['Estelle','N’Guessan'],['Hawa','Diallo'],['Rokia','Fofana'],['Bernadette','Koffi'],
  ['Aya','Coulibaly'],['Safiatou','Sylla'],['Clarisse','Allou'],['Rachel','Brou'],['Manuella','Zadi']
];
const specialties=['Couture','Pâtisserie','Coiffure','Esthétique','Cuisine'];
const schools=['Centre de Formation de Cocody','Institut IFEF Yopougon','Centre de Formation de Treichville','École des Métiers d’Abidjan'];
const cities=['Abidjan','Bouaké','Yamoussoukro','San-Pédro','Daloa'];
const statuses: Learner['status'][]=['En recherche d’emploi','En activité salariée','Entrepreneure','En stage','En formation complémentaire','Situation à confirmer'];
export const mockLearners: Learner[] = names.map((n,i)=>({
  id:`L${i+1}`,matricule:`IFEF-2024-${String(i+1).padStart(3,'0')}`,
  firstName:n[0],lastName:n[1],email:i===0?'aicha@femmeplus.demo':`femme${i+1}@demo.femmeplus`,
  school:schools[i%schools.length],specialty:specialties[i%specialties.length],year:2024-(i%3),
  city:cities[i%cities.length],status:statuses[i%statuses.length],verification:i<12?'Vérifiée':'En attente',
  publicProfile:i<8,showName:true,showPhoto:i!==4,showSchool:true,showPortfolio:true,allowContact:true,
  photo:`https://i.pravatar.cc/300?img=${30+i}`,description:`Professionnelle dynamique spécialisée en ${specialties[i%specialties.length]}, avec le goût du travail bien fait et l’envie de grandir.`,
  skills:i%2?[ 'Créativité','Organisation','Travail en équipe']:[ 'Autonomie','Service client','Gestion du temps'],qualifications:['Diplôme professionnel','Formation pratique'],
  jobConfirmed:i%5===1
}));

export const mockJobs: Job[] = [
  {id:'J1',title:'Assistante couturière',organization:'Atelier N’kémé',specialty:'Couture',contract:'CDD',location:'Abidjan',description:'Vous participez à la confection, aux essayages et à la finition de pièces sur mesure.',skills:['Confection','Prise de mesures','Finition'],published:true,publicationDate:'2026-11-20',deadline:'2026-12-15'},
  {id:'J2',title:'Aide pâtissière',organization:'Maison Dulcé',specialty:'Pâtisserie',contract:'CDI',location:'Abidjan',description:'Production quotidienne de pâtisseries et respect des normes d’hygiène.',skills:['Pâtisserie','Hygiène','Organisation'],published:true,publicationDate:'2026-11-22',deadline:'2026-12-18'},
  {id:'J3',title:'Coiffeuse polyvalente',organization:'CBeauty',specialty:'Coiffure',contract:'CDD',location:'Yamoussoukro',description:'Accueil de la clientèle et réalisation de soins capillaires.',skills:['Tresses','Soins','Accueil'],published:true,publicationDate:'2026-11-24',deadline:'2026-12-20'},
  {id:'J4',title:'Conseillère beauté',organization:'Institut Éclat',specialty:'Esthétique',contract:'Stage rémunéré',location:'Abidjan',description:'Conseil, soins et vente de produits esthétiques.',skills:['Maquillage','Conseil','Relation client'],published:true,publicationDate:'2026-11-25',deadline:'2026-12-22'},
  {id:'J5',title:'Chef cuisinière de collectivité',organization:'Resto Social',specialty:'Cuisine',contract:'CDI',location:'Bouaké',description:'Préparation des menus et encadrement d’une petite équipe.',skills:['Cuisine','Planification','Hygiène'],published:true,publicationDate:'2026-11-26',deadline:'2026-12-25'},
  {id:'J6',title:'Opératrice couture industrielle',organization:'Textile Plus',specialty:'Couture',contract:'CDI',location:'Daloa',description:'Confection en série avec contrôle qualité des produits.',skills:['Machine à coudre','Contrôle qualité','Rigueur'],published:true,publicationDate:'2026-11-27',deadline:'2026-12-28'},
  {id:'J7',title:'Vendeuse en boutique',organization:'Saveurs du Sud',specialty:'Pâtisserie',contract:'CDD',location:'San-Pédro',description:'Vente, mise en rayon et présentation des produits.',skills:['Vente','Accueil','Caisse'],published:false,publicationDate:'2026-11-28',deadline:'2026-12-29'},
  {id:'J8',title:'Styliste ongulaire',organization:'Soko Beauty',specialty:'Esthétique',contract:'Freelance',location:'Abidjan',description:'Réalisation de prestations ongulaires pour une clientèle variée.',skills:['Onglerie','Créativité','Hygiène'],published:true,publicationDate:'2026-11-29',deadline:'2026-12-30'}
];
export const mockPortfolio: PortfolioItem[] = Array.from({length:12},(_,i)=>({
  id:`P${i+1}`,learnerId:`L${(i%15)+1}`,title:['Collection robe pagne','Wedding cake floral','Coiffure événementielle','Maquillage de soirée','Menu gala','Broderie personnalisée'][i%6],
  description:'Réalisation professionnelle conçue avec soin pour répondre aux besoins du client.',specialty:specialties[i%specialties.length],
  skills:['Créativité','Précision','Service client'],date:`2026-${String((i%9)+1).padStart(2,'0')}-${String((i%27)+1).padStart(2,'0')}`,
  image:`https://picsum.photos/seed/femmeplus${i}/700/500`
}));
export const mockApplications: Application[] = Array.from({length:10},(_,i)=>({
  id:`A${i+1}`,learnerId:i===0?'L1':`L${(i%15)+1}`,jobId:`J${(i%8)+1}`,
  status:(['Envoyée','Consultée','Présélectionnée','Entretien programmé','Acceptée','Refusée'] as Application['status'][])[i%6],
  note:i%3===0?'Candidate à rencontrer rapidement':'',date:`2026-11-${String(i+20).padStart(2,'0')}`
}));
export const mockAppointments: Appointment[] = [
  {id:'R1',learnerId:'L1',date:'2026-12-03',time:'10:00',type:'Entretien professionnel',organization:'IFEF Côte d’Ivoire',location:'Cocody, salle 4',status:'Confirmé',instructions:'Apporter votre CV et une pièce d’identité.'},
  {id:'R2',learnerId:'L2',date:'2026-12-05',time:'14:30',type:'Orientation emploi',organization:'IFEF Côte d’Ivoire',location:'Visioconférence',status:'Confirmé',instructions:'Lien envoyé par email.'},
  {id:'R3',learnerId:'L3',date:'2026-12-08',time:'09:00',type:'Entretien recruteur',organization:'Atelier N’kémé',location:'Abidjan Plateau',status:'Confirmé',instructions:'Présentation du portfolio.'},
  {id:'R4',learnerId:'L4',date:'2026-12-10',time:'11:00',type:'Conseil en insertion',organization:'IFEF Côte d’Ivoire',location:'Yopougon',status:'Confirmé',instructions:'Apporter vos diplômes.'},
  {id:'R5',learnerId:'L5',date:'2026-12-12',time:'15:00',type:'Atelier entrepreneuriat',organization:'FEMME+ Hub',location:'Treichville',status:'Modifié',instructions:'Séance collective.'}
];
