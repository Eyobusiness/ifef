import { Injectable,signal,computed } from '@angular/core';
import { StoreService } from './store.service';
export type Role='public'|'learner'|'company'|'admin';
export const LEARNER_DEMO_PASSWORD='Demo123!';
export type LearnerLoginResult=
  |{ok:true;learnerId:string}
  |{ok:false;reason:'not-found'|'wrong-password'};
@Injectable({providedIn:'root'})
export class AuthService {
  constructor(private store:StoreService){}
  role=signal<Role>((localStorage.getItem('fp-role') as Role)||'public');
  learnerId=signal<string>(localStorage.getItem('fp-user')||'');
  companyId=signal<string>(localStorage.getItem('makher-company-user')||'');
  learner=computed(()=>this.store.learners().find(l=>l.id===this.learnerId())??this.store.learners()[0]);
  isLearner=computed(()=>this.role()==='learner'); isAdmin=computed(()=>this.role()==='admin');
  isCompany=computed(()=>this.role()==='company');
  login(email:string,password:string):Role|null {
    if(email.toLowerCase()==='admin@femmeplus.demo'&&password==='Demo123!'){this.persist('admin','');return 'admin'}
    const company=this.store.companies().find(c=>c.email.toLowerCase()===email.toLowerCase()&&c.password===password);
    if(company){this.persistCompany(company.id);return 'company'}
    return null;
  }
  loginLearnerByMatricule(matricule:string,password:string):LearnerLoginResult {
    const normalizedMatricule=matricule.trim().toLocaleUpperCase();
    const learner=this.store.learners().find(item=>item.matricule.trim().toLocaleUpperCase()===normalizedMatricule);
    if(!learner)return {ok:false,reason:'not-found'};
    if(password!==LEARNER_DEMO_PASSWORD)return {ok:false,reason:'wrong-password'};
    this.persist('learner',learner.id);
    return {ok:true,learnerId:learner.id};
  }
  loginLearner(learnerId:string){this.persist('learner',learnerId)}
  loginVisitor(){this.persist('public','');return 'public'}
  private persist(role:Role,learnerId:string){this.role.set(role);this.learnerId.set(learnerId);localStorage.setItem('fp-role',role);localStorage.setItem('fp-user',learnerId)}
  private persistCompany(companyId:string){this.role.set('company');this.companyId.set(companyId);localStorage.setItem('fp-role','company');localStorage.setItem('makher-company-user',companyId)}
  company=computed(()=>this.store.companies().find(c=>c.id===this.companyId())??this.store.companies().find(c=>c.id==='C1')!);
  loginCompany(companyId:string){this.persistCompany(companyId)}
  logout(){this.role.set('public');this.learnerId.set('');this.companyId.set('');localStorage.removeItem('fp-role');localStorage.removeItem('fp-user');localStorage.removeItem('makher-company-user')}
}
