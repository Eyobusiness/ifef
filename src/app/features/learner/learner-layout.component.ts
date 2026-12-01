import { Component,inject,signal } from '@angular/core';
import { RouterLink,RouterLinkActive,RouterOutlet,Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone:true,
  imports:[RouterOutlet,RouterLink,RouterLinkActive],
  template:`<div class="learner-shell"><aside class="sidebar"><a routerLink="/espace/dashboard" class="brand" aria-label="Retour au tableau de bord apprenante"><img class="official-logo" src="/icons/Logo MakHer.png" alt="MakHer"></a><nav><a routerLink="/espace/dashboard" routerLinkActive="active">Tableau de bord</a><a routerLink="/espace/mon-profil" routerLinkActive="active">Mon profil</a><a routerLink="/espace/mon-portfolio" routerLinkActive="active">Mon portfolio</a><a routerLink="/espace/mon-cv" routerLinkActive="active">Mon CV</a><a routerLink="/espace/offres" routerLinkActive="active">Offres</a><a routerLink="/espace/candidatures" routerLinkActive="active">Candidatures</a><a routerLink="/espace/rendez-vous" routerLinkActive="active">Rendez-vous</a><a routerLink="/espace/mises-en-relation" routerLinkActive="active">Mises en relation</a><a routerLink="/espace/parametres" routerLinkActive="active">Paramètres</a></nav><button class="logout" (click)="logout()">Déconnexion</button></aside><main><header class="top"><button class="menu" (click)="open.set(!open())" aria-label="Ouvrir le menu">☰</button><strong>Espace apprenante</strong><div class="avatar">{{auth.learner().firstName[0]}}</div></header><div class="content"><router-outlet/></div></main><nav class="bottom"><a routerLink="/espace/dashboard" routerLinkActive="active">Accueil</a><a routerLink="/espace/offres" routerLinkActive="active">Offres</a><a routerLink="/espace/candidatures" routerLinkActive="active">Suivi</a><a routerLink="/espace/mon-profil" routerLinkActive="active">Profil</a></nav>@if(open()){<div class="drawer-backdrop" (click)="open.set(false)"><aside class="drawer" (click)="$event.stopPropagation()"><a routerLink="/espace/dashboard" (click)="open.set(false)">Tableau de bord</a><a routerLink="/espace/mon-profil" (click)="open.set(false)">Mon profil</a><a routerLink="/espace/mon-portfolio" (click)="open.set(false)">Mon portfolio</a><a routerLink="/espace/offres" (click)="open.set(false)">Offres d’emploi</a><a routerLink="/espace/candidatures" (click)="open.set(false)">Mes candidatures</a><a routerLink="/espace/rendez-vous" (click)="open.set(false)">Mes rendez-vous</a>      <a routerLink="/espace/mises-en-relation" (click)="open.set(false)">Mises en relation</a><a routerLink="/espace/parametres" (click)="open.set(false)">Paramètres</a><button type="button" (click)="logout()">Déconnexion</button></aside></div>}</div>`,
  styles:[`
    .learner-shell{min-height:100dvh}
    .sidebar{position:fixed;inset:0 auto 0 0;width:230px;height:100dvh;overflow-y:auto;background:#fff;border-right:1px solid var(--line);padding:20px;display:flex;flex-direction:column;z-index:30}
    .brand{text-decoration:none;padding:4px 10px}.brand .official-logo{height:38px}
    .sidebar nav{display:grid;gap:5px;margin-top:32px}
    .sidebar nav a{padding:11px 12px;border-radius:9px;text-decoration:none;color:var(--muted);font-weight:700}
    .sidebar nav a.active{background:var(--rose);color:var(--primary)}
    .logout{margin-top:auto;border:0;background:transparent;text-align:left;padding:12px;color:var(--danger);font-weight:700;cursor:pointer}
    .learner-shell main{min-width:0;margin-left:230px}
    .top{position:fixed;top:0;right:0;left:230px;height:68px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:flex-end;padding:0 24px;gap:12px;z-index:25}
    .top strong{margin-right:auto}.menu{display:none;border:0;background:transparent;font-size:1.5rem}
    .avatar{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--primary);color:#fff;font-weight:800}
    .content{padding:92px 24px 24px}.bottom{display:none}.drawer-backdrop{display:none}
    @media(max-width:700px){
      .learner-shell{padding-bottom:66px}.sidebar{display:none}.learner-shell main{margin-left:0}
      .top{left:0;height:58px;padding:0 12px}.menu{display:block}.top strong{font-size:.95rem}
      .content{padding:72px 12px 14px}
      .bottom{display:grid;position:fixed;z-index:30;bottom:0;left:0;right:0;height:66px;grid-template-columns:repeat(4,1fr);background:#fff;border-top:1px solid var(--line);margin:0}
      .bottom a{display:grid;place-items:center;text-decoration:none;font-size:.72rem;color:var(--muted);font-weight:700}
      .bottom a.active{color:var(--primary)}
      .drawer-backdrop{display:block;position:fixed;inset:58px 0 66px;background:rgba(38,18,42,.45);z-index:40}
      .drawer{width:min(300px,82vw);height:100%;background:#fff;padding:20px;display:grid;align-content:start;gap:8px;overflow-y:auto}
      .drawer a{padding:12px;text-decoration:none;border-radius:8px;font-weight:700}.drawer button{margin-top:10px;border:0;background:#fff0f2;color:var(--danger);padding:12px;border-radius:8px;font-weight:800;text-align:left}
      .drawer a:hover{background:var(--rose)}
    }
  `]
})
export class LearnerLayoutComponent {
  auth=inject(AuthService);router=inject(Router);open=signal(false);
  logout(){this.auth.logout();this.router.navigate(['/'])}
}
