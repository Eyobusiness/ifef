import { Routes } from '@angular/router';
import { learnerGuard, adminGuard, companyGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {path:'',loadComponent:()=>import('./features/public/public-layout.component').then(m=>m.PublicLayoutComponent),children:[
    {path:'',loadComponent:()=>import('./features/public/home.component').then(m=>m.HomeComponent)},
    {path:'talents',loadComponent:()=>import('./features/public/talents.component').then(m=>m.TalentsComponent)},
    {path:'talents/:id',loadComponent:()=>import('./features/public/talent-detail.component').then(m=>m.TalentDetailComponent)}
  ]},
  {path:'connexion',loadComponent:()=>import('./features/auth/login.component').then(m=>m.LoginComponent)},
  {path:'inscription',loadComponent:()=>import('./features/auth/register.component').then(m=>m.RegisterComponent)},
  {path:'entreprise',canActivate:[companyGuard],loadComponent:()=>import('./features/company/company-layout.component').then(m=>m.CompanyLayoutComponent),children:[
    {path:'dashboard',loadComponent:()=>import('./features/company/company.component').then(m=>m.CompanyComponent)},
    {path:'talents',loadComponent:()=>import('./features/company/company.component').then(m=>m.CompanyComponent)},
    {path:'demandes',loadComponent:()=>import('./features/company/company.component').then(m=>m.CompanyComponent)},
    {path:'',pathMatch:'full',redirectTo:'dashboard'}
  ]},
  {path:'espace',canActivate:[learnerGuard],loadComponent:()=>import('./features/learner/learner-layout.component').then(m=>m.LearnerLayoutComponent),children:[
    {path:'dashboard',loadComponent:()=>import('./features/learner/dashboard.component').then(m=>m.LearnerDashboardComponent)},
    {path:'mon-profil',loadComponent:()=>import('./features/learner/profile.component').then(m=>m.LearnerProfileComponent)},
    {path:'mon-portfolio',loadComponent:()=>import('./features/learner/portfolio.component').then(m=>m.LearnerPortfolioComponent)},
    {path:'mon-cv',loadComponent:()=>import('./features/learner/cv.component').then(m=>m.LearnerCvComponent)},
    {path:'offres',loadComponent:()=>import('./features/learner/jobs.component').then(m=>m.LearnerJobsComponent)},
    {path:'candidatures',loadComponent:()=>import('./features/learner/applications.component').then(m=>m.LearnerApplicationsComponent)},
    {path:'rendez-vous',loadComponent:()=>import('./features/learner/appointments.component').then(m=>m.LearnerAppointmentsComponent)},
    {path:'parametres',loadComponent:()=>import('./features/learner/settings.component').then(m=>m.LearnerSettingsComponent)},
    {path:'',pathMatch:'full',redirectTo:'dashboard'}
  ]},
  {path:'admin',canActivate:[adminGuard],loadComponent:()=>import('./features/admin/admin-layout.component').then(m=>m.AdminLayoutComponent),children:[
    {path:'dashboard',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'apprenantes',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'apprenantes/:id',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'offres',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'candidatures',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'rendez-vous',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'insertion',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'statistiques',loadComponent:()=>import('./features/admin/admin-pages.component').then(m=>m.AdminPagesComponent)},
    {path:'',pathMatch:'full',redirectTo:'dashboard'}
  ]},
  {path:'**',redirectTo:''}
];
