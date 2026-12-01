import { inject } from '@angular/core';
import { CanActivateFn,Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
export const learnerGuard:CanActivateFn=()=>inject(AuthService).isLearner()?true:inject(Router).createUrlTree(['/connexion']);
export const adminGuard:CanActivateFn=()=>inject(AuthService).isAdmin()?true:inject(Router).createUrlTree(['/connexion']);
export const companyGuard:CanActivateFn=()=>inject(AuthService).isCompany()?true:inject(Router).createUrlTree(['/connexion']);
