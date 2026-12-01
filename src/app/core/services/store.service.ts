import { Injectable, signal, computed } from '@angular/core';
import { Learner,ProfessionalSkill,PortfolioItem,Job,Application,Appointment,Company,Partner,TalentSelection,RecruitmentRequest,MakherNotification,RecruitmentRequestStatus } from '../models/models';
import { mockLearners,mockPortfolio,mockJobs,mockApplications,mockAppointments,mockCompanies,mockPartners } from '../../data/mock-data';

function isProfessionalSkill(value:unknown):value is ProfessionalSkill {
  if(typeof value!=='object'||value===null||!('name' in value)||!('level' in value))return false;
  return typeof value.name==='string'&&['Débutante','Intermédiaire','Avancée','Experte'].includes(String(value.level));
}

@Injectable({providedIn:'root'})
export class StoreService {
  private read<T>(key:string,fallback:T[]):T[]{ try{return JSON.parse(localStorage.getItem(key)??'null') ?? fallback}catch{return fallback} }
  private persist<T>(key:string,value:T){localStorage.setItem(key,JSON.stringify(value))}
  private readLearners():Learner[]{
    const stored=this.read('fp-learners',mockLearners);
    const legacyPhotos=[
      'https://img.freepik.com/photos-premium/couturiere-africaine-coude-vetements-lieu-travail-du-tailleur-machine-coudre-rouleaux-tissu-fil_660230-6208.jpg',
      'https://tse2.mm.bing.net/th/id/OIP.ZqpRBDV9sqAP4g5gKFvxegHaHa?r=0&pid=ImgDet&w=192&h=192&c=7&o=7&rm=3',
      'https://tse4.mm.bing.net/th/id/OIP.K_1a_dBjCn3M4sPRPG1eLQHaE8?r=0&pid=ImgDet&w=192&h=128&c=7&o=7&rm=3',
    ];
    const learners=stored.map(learner=>{
      const mock=mockLearners.find(item=>item.id===learner.id);
      const photo=legacyPhotos.includes(learner.photo)?mock?.photo??learner.photo:learner.photo;
      const storedSkills:unknown=learner.skills;
      const originalSkills:unknown[]=Array.isArray(storedSkills)?storedSkills:[];
      const skills=originalSkills
        .map(skill=>typeof skill==='string'?{name:skill,level:'Intermédiaire' as const}:isProfessionalSkill(skill)?skill:null)
        .filter((skill):skill is ProfessionalSkill=>skill!==null)
      const experiences=learner.experiences??[];
      const education=learner.education??[];
      const availability=learner.availability;
      const availableFrom=learner.availableFrom??'';
      const showAvailability=learner.showAvailability??false;
      const demo=learner.demo??Boolean(mock);
      const changed=photo!==learner.photo||skills.length!==originalSkills.length||
        experiences!==learner.experiences||education!==learner.education||
        availableFrom!==learner.availableFrom||showAvailability!==learner.showAvailability||demo!==learner.demo||
        skills.some((skill,index)=>skill!==originalSkills[index]);
      return changed?{...learner,photo,skills,experiences,education,availability,availableFrom,showAvailability,demo}:learner;
    });
    if(learners.some((learner,index)=>learner!==stored[index]))this.persist('fp-learners',learners);
    return learners;
  }
  private readPortfolio():PortfolioItem[]{
    const stored=this.read('fp-portfolio',mockPortfolio);
    const legacyImage='https://tse1.explicit.bing.net/th/id/OIP.QImGBgZRrZBtqhHxH11M4wHaE8?r=0&pid=ImgDet&w=192&h=128&c=7&o=7&rm=3';
    const portfolio=stored.map(item=>{
      if(item.image!==legacyImage&&item.type)return item;
      const mock=mockPortfolio.find(entry=>entry.id===item.id);
      return {...item,image:item.image===legacyImage?mock?.image??item.image:item.image,type:item.type??'Réalisation'};
    });
    if(portfolio.some((item,index)=>item!==stored[index]))this.persist('fp-portfolio',portfolio);
    return portfolio;
  }
  learners=signal<Learner[]>(this.readLearners());
  portfolio=signal<PortfolioItem[]>(this.readPortfolio());
  jobs=signal<Job[]>(this.read('fp-jobs',mockJobs));
  applications=signal<Application[]>(this.read('fp-applications',mockApplications));
  appointments=signal<Appointment[]>(this.read('fp-appointments',mockAppointments));
  companies=signal<Company[]>(this.read('makher-companies',mockCompanies));
  partners=signal<Partner[]>(this.read('makher-partners',mockPartners));
  selections=signal<TalentSelection[]>(this.read('makher-selections',[]));
  recruitmentRequests=signal<RecruitmentRequest[]>(this.read('makher-requests',[]));
  notifications=signal<MakherNotification[]>(this.read('makher-notifications',[]));
  publicLearners=computed(()=>this.learners().filter(l=>l.publicProfile).map(learner=>({
    ...learner,
    firstName:learner.showName?learner.firstName:'Profil',
    lastName:learner.showName?learner.lastName:'',
    photo:learner.showPhoto?learner.photo:'/icons/Logo MakHer.png',
    school:learner.showSchool?learner.school:'',
  })));
  profileCompletion(learnerId:string):number{
    const learner=this.learners().find(item=>item.id===learnerId);
    if(!learner)return 0;
    const complete=[
      Boolean(learner.photo),
      Boolean(learner.description.trim()),
      Boolean(learner.specialty),
      learner.skills.length>0,
      Boolean(learner.school&&learner.year),
      this.portfolio().some(item=>item.learnerId===learnerId),
      Boolean(learner.availability),
    ].filter(Boolean).length;
    return Math.round((complete/7)*100);
  }
  updateLearner(updated:Learner){this.learners.update(v=>v.map(l=>l.id===updated.id?updated:l));this.persist('fp-learners',this.learners())}
  addPortfolio(item:PortfolioItem){this.portfolio.update(v=>[item,...v]);this.persist('fp-portfolio',this.portfolio())}
  updatePortfolio(item:PortfolioItem){this.portfolio.update(v=>v.map(p=>p.id===item.id?item:p));this.persist('fp-portfolio',this.portfolio())}
  deletePortfolio(id:string){this.portfolio.update(v=>v.filter(p=>p.id!==id));this.persist('fp-portfolio',this.portfolio())}
  addApplication(app:Application){this.applications.update(v=>[app,...v]);this.persist('fp-applications',this.applications())}
  updateApplication(id:string,changes:Partial<Application>){this.applications.update(v=>v.map(a=>a.id===id?{...a,...changes}:a));this.persist('fp-applications',this.applications())}
  saveJobs(){this.persist('fp-jobs',this.jobs())}
  saveAppointments(){this.persist('fp-appointments',this.appointments())}
  upsertJob(job:Job){this.jobs.update(v=>v.some(j=>j.id===job.id)?v.map(j=>j.id===job.id?job:j):[job,...v]);this.saveJobs()}
  deleteJob(id:string){this.jobs.update(v=>v.filter(j=>j.id!==id));this.saveJobs()}
  upsertAppointment(item:Appointment){this.appointments.update(v=>v.some(a=>a.id===item.id)?v.map(a=>a.id===item.id?item:a):[item,...v]);this.saveAppointments()}
  upsertCompany(company:Company){this.companies.update(v=>v.some(c=>c.id===company.id)?v.map(c=>c.id===company.id?company:c):[company,...v]);localStorage.setItem('makher-companies',JSON.stringify(this.companies()))}
  upsertPartner(partner:Partner){this.partners.update(v=>v.some(p=>p.id===partner.id)?v.map(p=>p.id===partner.id?partner:p):[partner,...v]);localStorage.setItem('makher-partners',JSON.stringify(this.partners()))}
  toggleSelection(companyId:string,learnerId:string):boolean{
    const exists=this.selections().some(s=>s.companyId===companyId&&s.learnerId===learnerId);
    const next=exists?this.selections().filter(s=>!(s.companyId===companyId&&s.learnerId===learnerId)):
      [...this.selections(),{companyId,learnerId,createdAt:new Date().toISOString()}];
    this.selections.set(next);this.persist('makher-selections',next);return !exists;
  }
  selectionsFor(companyId:string){return this.selections().filter(s=>s.companyId===companyId).map(s=>s.learnerId)}
  upsertRequest(request:RecruitmentRequest){
    this.recruitmentRequests.update(v=>v.some(r=>r.id===request.id)?v.map(r=>r.id===request.id?request:r):[request,...v]);
    this.persist('makher-requests',this.recruitmentRequests());
  }
  updateRequestStatus(id:string,status:RecruitmentRequestStatus,actor:'Entreprise'|'IFEF'|'Candidate',description:string){
    const now=new Date().toISOString();
    const request=this.recruitmentRequests().find(r=>r.id===id);
    if(!request)return;
    const updated:RecruitmentRequest={...request,status,updatedAt:now,
      history:[...(request.history||[]),{id:`H-${Date.now()}`,status,date:now,description,actor}]};
    this.upsertRequest(updated);
    const company=this.companies().find(c=>c.id===request.companyId);
    this.addNotification({
      id:`N-${Date.now()}`,companyId:request.companyId,title:'Évolution de votre demande',
      message:`${request.reference} : ${status}`,date:now,read:false,link:`/entreprise/demandes/${request.id}`
    });
  }
  respondToRequest(requestId:string,learnerId:string,response:'Acceptée'|'Refusée'){
    const request=this.recruitmentRequests().find(r=>r.id===requestId);
    if(!request||!request.learnerIds.includes(learnerId))return;
    const learnerResponses={...(request.learnerResponses||{}),[learnerId]:response};
    const transmitted=request.learnerIds.filter(id=>learnerResponses[id]==='Acceptée');
    const allResponded=request.learnerIds.every(id=>learnerResponses[id]&&learnerResponses[id]!=='En attente');
    const status:RecruitmentRequestStatus=transmitted.length>0?(allResponded?'Profils transmis':'En attente de l’accord des candidates'):'Refusée';
    const now=new Date().toISOString();
    const updated:RecruitmentRequest={...request,learnerResponses,status,updatedAt:now,
      history:[...(request.history||[]),{id:`H-${Date.now()}`,status,date:now,description:`Réponse candidate : ${response}`,actor:'Candidate'}]};
    this.upsertRequest(updated);
    this.addNotification({id:`N-${Date.now()}`,companyId:request.companyId,title:'Réponse de candidate',message:`Une candidate a répondu ${response.toLowerCase()} à ${request.reference}.`,date:now,read:false,link:`/entreprise/demandes/${request.id}`});
  }
  addNotification(notification:MakherNotification){
    this.notifications.update(v=>[notification,...v]);this.persist('makher-notifications',this.notifications());
  }
  markNotificationRead(id:string){
    this.notifications.update(v=>v.map(n=>n.id===id?{...n,read:true}:n));this.persist('makher-notifications',this.notifications());
  }
  resetDemoData(){
    localStorage.removeItem('fp-role');
    localStorage.removeItem('fp-user');
    localStorage.removeItem('makher-company-user');
    const keys=[
      'fp-learners','fp-portfolio','fp-jobs','fp-applications','fp-appointments',
      'makher-companies','makher-partners','makher-selections','makher-requests','makher-notifications'
    ];
    for(const key of keys)localStorage.removeItem(key);
  }
  deleteRequest(id:string){
    this.recruitmentRequests.update(v=>v.filter(r=>r.id!==id));this.persist('makher-requests',this.recruitmentRequests());
  }
}
