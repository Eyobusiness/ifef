import { Injectable, signal, computed } from '@angular/core';
import { Learner,PortfolioItem,Job,Application,Appointment } from '../models/models';
import { mockLearners,mockPortfolio,mockJobs,mockApplications,mockAppointments } from '../../data/mock-data';

@Injectable({providedIn:'root'})
export class StoreService {
  private read<T>(key:string,fallback:T[]):T[]{ try{return JSON.parse(localStorage.getItem(key)??'null') ?? fallback}catch{return fallback} }
  private persist<T>(key:string,value:T){localStorage.setItem(key,JSON.stringify(value))}
  learners=signal<Learner[]>(this.read('fp-learners',mockLearners));
  portfolio=signal<PortfolioItem[]>(this.read('fp-portfolio',mockPortfolio));
  jobs=signal<Job[]>(this.read('fp-jobs',mockJobs));
  applications=signal<Application[]>(this.read('fp-applications',mockApplications));
  appointments=signal<Appointment[]>(this.read('fp-appointments',mockAppointments));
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
}
