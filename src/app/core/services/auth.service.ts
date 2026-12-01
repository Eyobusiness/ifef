import { Injectable,signal,computed } from '@angular/core';
import { StoreService } from './store.service';
export type Role='public'|'learner'|'company'|'admin';
@Injectable({providedIn:'root'})
export class AuthService {
  constructor(private store:StoreService){}
  role=signal<Role>((localStorage.getItem('fp-role') as Role)||'public');
  learnerId=signal<string>(localStorage.getItem('fp-user')||'');
  learner=computed(()=>this.store.learners().find(l=>l.id===this.learnerId())??this.store.learners()[0]);
  isLearner=computed(()=>this.role()==='learner'); isAdmin=computed(()=>this.role()==='admin');
  isCompany=computed(()=>this.role()==='company');
  login(email:string,password:string):Role|null {
    if(password!=='Demo123!')return null;
    if(email==='admin@femmeplus.demo'){this.role.set('admin');this.persist('admin','');return 'admin'}
    if(email.endsWith('@entreprise.demo')){this.persist('company','C1');return 'company'}
    if(email==='aicha@femmeplus.demo'||email.endsWith('@femmeplus.demo')){this.role.set('learner');this.persist('learner','L1');return 'learner'}
    return null;
  }
  loginVisitor(){this.persist('public','');return 'public'}
  private persist(role:Role,learnerId:string){this.role.set(role);this.learnerId.set(learnerId);localStorage.setItem('fp-role',role);localStorage.setItem('fp-user',learnerId)}
  logout(){this.persist('public','')}
}
