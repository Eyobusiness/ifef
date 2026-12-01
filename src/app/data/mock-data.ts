import { Learner, PortfolioItem, Job, Application, Appointment, Company, Partner } from '../core/models/models';

const names = [
  ['Aïcha','Koné'],['Mariam','Traoré'],['Fatou','Bamba'],['Nadine','Soro'],['Grace','Yao'],
  ['Kadiatou','Cissé'],['Estelle','N’Guessan'],['Hawa','Diallo'],['Rokia','Fofana'],['Bernadette','Koffi'],
  ['Aya','Coulibaly'],['Safiatou','Sylla'],['Clarisse','Allou'],['Rachel','Brou'],['Manuella','Zadi']
];
const specialties=['Couture','Pâtisserie'];
const schools=['Centre de Formation de Cocody','Institut IFEF Yopougon','Centre de Formation de Treichville','École des Métiers d’Abidjan'];
const cities=['Abidjan','Bouaké','Yamoussoukro','San-Pédro','Daloa'];
const statuses: Learner['status'][]=['En recherche d’emploi','En activité salariée','Entrepreneure','En stage','En formation complémentaire','Situation à confirmer'];
export const mockLearners: Learner[] = names.map((n,i)=>({
  id:`L${i+1}`,matricule:`IFEF-2024-${String(i+1).padStart(3,'0')}`,
  firstName:n[0],lastName:n[1],email:i===0?'aicha@femmeplus.demo':`femme${i+1}@demo.femmeplus`,
  school:schools[i%schools.length],specialty:specialties[i%specialties.length],year:2024-(i%3),
  city:cities[i%cities.length],status:statuses[i%statuses.length],verification:i<12?'Vérifiée':'En attente',
  publicProfile:i<8,showName:true,showPhoto:i!==4,showSchool:true,showPortfolio:true,allowContact:true,
  photo:i%3===0?'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85':i%3===1?'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85':'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85',
  description:`Professionnelle dynamique spécialisée en ${specialties[i%specialties.length]}, avec le goût du travail bien fait et l’envie de grandir.`,
  skills:i%2?[ 'Créativité','Organisation','Travail en équipe']:[ 'Autonomie','Service client','Gestion du temps'],qualifications:['Diplôme professionnel','Formation pratique'],
  jobConfirmed:i%5===1
}));

export const mockJobs: Job[] = [
  {id:'J1',title:'Assistante couturière',organization:'Atelier N’kémé',specialty:'Couture',contract:'CDD',location:'Abidjan',description:'Vous participez à la confection, aux essayages et à la finition de pièces sur mesure.',skills:['Confection','Prise de mesures','Finition'],published:true,publicationDate:'2026-11-20',deadline:'2026-12-15'},
  {id:'J2',title:'Aide pâtissière',organization:'Maison Dulcé',specialty:'Pâtisserie',contract:'CDI',location:'Abidjan',description:'Production quotidienne de pâtisseries et respect des normes d’hygiène.',skills:['Pâtisserie','Hygiène','Organisation'],published:true,publicationDate:'2026-11-22',deadline:'2026-12-18'},
  {id:'J3',title:'Modiste assistante',organization:'Atelier Anouké',specialty:'Couture',contract:'CDD',location:'Yamoussoukro',description:'Création de pièces, essayages et préparation des collections locales.',skills:['Modélisme','Essayage','Finition'],published:true,publicationDate:'2026-11-24',deadline:'2026-12-20'},
  {id:'J4',title:'Vendeuse créatrice',organization:'Institut Saveurs',specialty:'Pâtisserie',contract:'Stage rémunéré',location:'Abidjan',description:'Mise en valeur des créations, accueil et vente de pâtisseries artisanales.',skills:['Accueil','Vente','Présentation'],published:true,publicationDate:'2026-11-25',deadline:'2026-12-22'},
  {id:'J5',title:'Chef pâtissière junior',organization:'Resto Social',specialty:'Pâtisserie',contract:'CDI',location:'Bouaké',description:'Préparation des commandes événementielles et encadrement d’une petite équipe.',skills:['Pâtisserie','Planification','Hygiène'],published:true,publicationDate:'2026-11-26',deadline:'2026-12-25'},
  {id:'J6',title:'Opératrice couture industrielle',organization:'Textile Plus',specialty:'Couture',contract:'CDI',location:'Daloa',description:'Confection en série avec contrôle qualité des produits.',skills:['Machine à coudre','Contrôle qualité','Rigueur'],published:true,publicationDate:'2026-11-27',deadline:'2026-12-28'},
  {id:'J7',title:'Vendeuse en boutique',organization:'Saveurs du Sud',specialty:'Pâtisserie',contract:'CDD',location:'San-Pédro',description:'Vente, mise en rayon et présentation des produits.',skills:['Vente','Accueil','Caisse'],published:false,publicationDate:'2026-11-28',deadline:'2026-12-29'},
  {id:'J8',title:'Créatrice textile indépendante',organization:'Soko Textile',specialty:'Couture',contract:'Freelance',location:'Abidjan',description:'Conception de séries textile et suivi des commandes partenaires.',skills:['Stylisme','Confection','Créativité'],published:true,publicationDate:'2026-11-29',deadline:'2026-12-30'}
];
export const mockPortfolio: PortfolioItem[] = Array.from({length:12},(_,i)=>({
  id:`P${i+1}`,learnerId:`L${(i%15)+1}`,title:['Collection robe pagne','Wedding cake floral','Tenue de cérémonie','Gâteau des saveurs','Broderie personnalisée','Collection tailleur'][i%6],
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
  {id:'R5',learnerId:'L5',date:'2026-12-12',time:'15:00',type:'Atelier entrepreneuriat',organization:'MAKHER Hub',location:'Treichville',status:'Modifié',instructions:'Séance collective.'}
];

export const mockCompanies: Company[] = [
  {id:'C1',name:'Atelier N’kémé',sector:'Textile et confection',contactName:'Awa Konan',email:'contact@atelier-nkeme.demo',phone:'+225 07 00 00 01',city:'Abidjan',status:'Validé'},
  {id:'C2',name:'Maison Dulcé',sector:'Agroalimentaire',contactName:'Marie Kouassi',email:'rh@maisondulce.demo',phone:'+225 07 00 00 02',city:'Abidjan',status:'Validé'},
  {id:'C3',name:'Textile Plus',sector:'Industrie textile',contactName:'Bintou Traoré',email:'recrutement@textileplus.demo',phone:'+225 07 00 00 03',city:'Daloa',status:'Validé'},
  {id:'C4',name:'Saveurs du Sud',sector:'Pâtisserie',contactName:'Nora Bamba',email:'direction@saveursdusud.demo',phone:'+225 07 00 00 04',city:'San-Pédro',status:'En attente'},
  {id:'C5',name:'Soko Textile',sector:'Mode locale',contactName:'Kady Soro',email:'hello@sokotextile.demo',phone:'+225 07 00 00 05',city:'Abidjan',status:'Validé'}
];

export const mockPartners: Partner[] = [
  {id:'P1',name:'Institution partenaire IFEF',description:'Institution nationale d’accompagnement des femmes.',website:'',type:'Institutionnel',logo:'',active:true},
  {id:'P2',name:'Chambre des métiers',description:'Appui à l’orientation professionnelle et à l’entrepreneuriat.',website:'',type:'Accompagnement',logo:'',active:true},
  {id:'P3',name:'Partenaire entreprises',description:'Réseau de recruteurs engagé pour l’insertion durable.',website:'',type:'Entreprises',logo:'',active:true},
  {id:'P4',name:'Organisation sociale',description:'Soutien aux initiatives locales et à l’autonomie économique.',website:'',type:'Association',logo:'',active:true}
];
