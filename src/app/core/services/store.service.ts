import { Injectable, signal, computed } from '@angular/core';
import { Learner,PortfolioItem,Job,Application,Appointment,Company,Partner,TalentSelection,RecruitmentRequest,MakherNotification,RecruitmentRequestStatus } from '../models/models';
import { mockLearners,mockPortfolio,mockJobs,mockApplications,mockAppointments,mockCompanies,mockPartners } from '../../data/mock-data';

@Injectable({providedIn:'root'})
export class StoreService {
  private read<T>(key:string,fallback:T[]):T[]{ try{return JSON.parse(localStorage.getItem(key)??'null') ?? fallback}catch{return fallback} }
  private persist<T>(key:string,value:T){localStorage.setItem(key,JSON.stringify(value))}
  learners=signal<Learner[]>(this.read('fp-learners',mockLearners));
  portfolio=signal<PortfolioItem[]>(this.read('fp-portfolio',mockPortfolio));
  jobs=signal<Job[]>(this.read('fp-jobs',mockJobs));
  applications=signal<Application[]>(this.read('fp-applications',mockApplications));
  appointments=signal<Appointment[]>(this.read('fp-appointments',mockAppointments));
  companies=signal<Company[]>(this.read('makher-companies',mockCompanies));
  partners=signal<Partner[]>(this.read('makher-partners',mockPartners));
  selections=signal<TalentSelection[]>(this.read('makher-selections',[]));
  recruitmentRequests=signal<RecruitmentRequest[]>(this.read('makher-requests',[]));
  notifications=signal<MakherNotification[]>(this.read('makher-notifications',[]));
  publicLearners=computed(()=>this.learners().filter(l=>l.publicProfile));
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
