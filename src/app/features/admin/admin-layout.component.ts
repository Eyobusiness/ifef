import { Component,inject } from '@angular/core';
import { RouterLink,RouterLinkActive,RouterOutlet,Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone:true,
  imports:[RouterOutlet,RouterLink,RouterLinkActive],
  template:`<div class="admin-shell"><aside><a routerLink="/admin/dashboard" class="brand" aria-label="Retour au tableau de bord administration"><img class="official-logo" src="/icons/Logo MakHer.png" alt="MakHer"></a><small>Administration</small><nav><a routerLink="/admin/dashboard" routerLinkActive="active">Tableau de bord</a><a routerLink="/admin/apprenantes" routerLinkActive="active">Apprenantes</a><a routerLink="/admin/entreprises" routerLinkActive="active">Entreprises</a><a routerLink="/admin/demandes" routerLinkActive="active">Demandes partenaires</a><a routerLink="/admin/offres" routerLinkActive="active">Offres d’emploi</a><a routerLink="/admin/candidatures" routerLinkActive="active">Candidatures</a><a routerLink="/admin/rendez-vous" routerLinkActive="active">Rendez-vous</a><a routerLink="/admin/insertion" routerLinkActive="active">Suivi insertion</a><a routerLink="/admin/statistiques" routerLinkActive="active">Statistiques</a></nav><button (click)="logout()">Déconnexion</button></aside><main><header><strong>Administration MAKHER</strong><div class="avatar">A</div></header><div class="content"><router-outlet/></div></main></div>`,
  styles:[`
    .admin-shell{min-height:100dvh}
    .admin-shell aside{position:fixed;inset:0 auto 0 0;width:230px;height:100dvh;overflow-y:auto;background:#2d1830;color:#fff;padding:20px;display:flex;flex-direction:column;z-index:30}
    .brand{text-decoration:none}.brand .official-logo{height:38px}
    aside small{opacity:.65;margin:4px 0 24px}.admin-shell nav{display:grid;gap:4px}
    .admin-shell nav a{color:#dacfdc;text-decoration:none;padding:11px;border-radius:8px;font-weight:700}
    .admin-shell nav a.active{background:rgba(255,255,255,.12);color:#fff}
    .admin-shell aside button{margin-top:auto;border:0;color:#fff;background:transparent;text-align:left;padding:11px}
    .admin-shell main{min-width:0;margin-left:230px}
    .admin-shell header{position:fixed;top:0;left:230px;right:0;height:68px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 24px;z-index:25}
    .avatar{width:38px;height:38px;border-radius:50%;background:var(--amber);display:grid;place-items:center;font-weight:800}
    .content{padding:92px 24px 24px}
    @media(max-width:700px){
      .admin-shell aside{width:78px;padding:12px 8px}.brand{font-size:.72rem}.brand span{display:block}
      .admin-shell aside small{display:none}.admin-shell nav a{font-size:0;min-height:42px}
      .admin-shell nav a:first-letter{font-size:1.1rem}.admin-shell aside button{font-size:.68rem;text-align:center;padding-inline:0}
      .admin-shell main{margin-left:78px}
      .admin-shell header{left:78px;height:58px;padding:0 12px}.content{padding:72px 10px 14px}
    }
  `]
})
export class AdminLayoutComponent {
  auth=inject(AuthService);router=inject(Router);
  logout(){this.auth.logout();this.router.navigate(['/'])}
}
