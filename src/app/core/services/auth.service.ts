import { Injectable,signal,computed } from '@angular/core';
import { StoreService } from './store.service';
export type Role='public'|'learner'|'company'|'admin';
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
    if((email.toLowerCase()==='aicha@femmeplus.demo'||email.toLowerCase().endsWith('@femmeplus.demo'))&&password==='Demo123!'){this.persist('learner','L1');return 'learner'}
    return null;
  }
  loginLearner(learnerId:string){this.persist('learner',learnerId)}
  loginVisitor(){this.persist('public','');return 'public'}
  private persist(role:Role,learnerId:string){this.role.set(role);this.learnerId.set(learnerId);localStorage.setItem('fp-role',role);localStorage.setItem('fp-user',learnerId)}
  private persistCompany(companyId:string){this.role.set('company');this.companyId.set(companyId);localStorage.setItem('fp-role','company');localStorage.setItem('makher-company-user',companyId)}
  company=computed(()=>this.store.companies().find(c=>c.id===this.companyId())??this.store.companies().find(c=>c.id==='C1')!);
  loginCompany(companyId:string){this.persistCompany(companyId)}
  logout(){this.role.set('public');this.learnerId.set('');this.companyId.set('');localStorage.removeItem('fp-role');localStorage.removeItem('fp-user');localStorage.removeItem('makher-company-user')}
}
