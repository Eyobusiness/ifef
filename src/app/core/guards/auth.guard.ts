import { inject } from '@angular/core';
import { CanActivateFn,Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
export const learnerGuard:CanActivateFn=()=>inject(AuthService).isLearner()?true:inject(Router).createUrlTree(['/connexion']);
export const adminGuard:CanActivateFn=()=>inject(AuthService).isAdmin()?true:inject(Router).createUrlTree(['/connexion']);
export const companyGuard:CanActivateFn=()=>{
  const auth=inject(AuthService);const router=inject(Router);
  if(!auth.isCompany())return router.createUrlTree(['/entreprise/connexion']);
  if(auth.company().status==='Refusé'||auth.company().status==='Suspendu'){
    auth.logout();return router.createUrlTree(['/entreprise/connexion']);
  }
  return true;
};
