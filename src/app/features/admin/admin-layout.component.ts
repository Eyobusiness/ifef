import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-shell" (keydown.escape)="open.set(false)">
      <aside class="sidebar">
        <a routerLink="/admin/dashboard" class="brand" aria-label="Retour au tableau de bord administration">
          <img class="official-logo" src="/icons/Logo MakHer.png" alt="MakHer">
        </a>
        <small>Administration</small>
        <nav aria-label="Navigation administration">
          <a routerLink="/admin/dashboard" routerLinkActive="active">Tableau de bord</a>
          <a routerLink="/admin/apprenantes" routerLinkActive="active">Apprenantes</a>
          <a routerLink="/admin/entreprises" routerLinkActive="active">Entreprises</a>
          <a routerLink="/admin/demandes" routerLinkActive="active">Demandes partenaires</a>
          <a routerLink="/admin/offres" routerLinkActive="active">Offres d’emploi</a>
          <a routerLink="/admin/candidatures" routerLinkActive="active">Candidatures</a>
          <a routerLink="/admin/rendez-vous" routerLinkActive="active">Rendez-vous</a>
          <a routerLink="/admin/insertion" routerLinkActive="active">Suivi insertion</a>
          <a routerLink="/admin/statistiques" routerLinkActive="active">Statistiques</a>
        </nav>
        <button type="button" class="logout" (click)="logout()">Déconnexion</button>
      </aside>

      <main>
        <header>
          <button
            class="menu"
            type="button"
            aria-controls="admin-mobile-menu"
            [attr.aria-expanded]="open()"
            [attr.aria-label]="open() ? 'Fermer le menu administration' : 'Ouvrir le menu administration'"
            (click)="open.update(value => !value)"
          >☰</button>
          <strong>Administration MAKHER</strong>
          <div class="avatar">A</div>
        </header>
        <div class="content"><router-outlet /></div>
      </main>

      @if (open()) {
        <div class="mobile-menu">
          <button class="backdrop" type="button" aria-label="Fermer le menu" (click)="open.set(false)"></button>
          <nav id="admin-mobile-menu" class="drawer" aria-label="Menu administration mobile">
            <a routerLink="/admin/dashboard" routerLinkActive="active" (click)="open.set(false)">Tableau de bord</a>
            <a routerLink="/admin/apprenantes" routerLinkActive="active" (click)="open.set(false)">Apprenantes</a>
            <a routerLink="/admin/entreprises" routerLinkActive="active" (click)="open.set(false)">Entreprises</a>
            <a routerLink="/admin/demandes" routerLinkActive="active" (click)="open.set(false)">Demandes partenaires</a>
            <a routerLink="/admin/offres" routerLinkActive="active" (click)="open.set(false)">Offres d’emploi</a>
            <a routerLink="/admin/candidatures" routerLinkActive="active" (click)="open.set(false)">Candidatures</a>
            <a routerLink="/admin/rendez-vous" routerLinkActive="active" (click)="open.set(false)">Rendez-vous</a>
            <a routerLink="/admin/insertion" routerLinkActive="active" (click)="open.set(false)">Suivi insertion</a>
            <a routerLink="/admin/statistiques" routerLinkActive="active" (click)="open.set(false)">Statistiques</a>
            <button type="button" class="drawer-logout" (click)="logout()">Déconnexion</button>
          </nav>
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-shell{min-height:100dvh}
    .sidebar{position:fixed;inset:0 auto 0 0;width:230px;height:100dvh;overflow-y:auto;background:#2d1830;color:#fff;padding:20px;display:flex;flex-direction:column;z-index:30}
    .brand{text-decoration:none}.brand .official-logo{height:38px}
    .sidebar small{opacity:.65;margin:4px 0 24px}
    .sidebar nav{display:grid;gap:4px}
    .sidebar nav a{color:#dacfdc;text-decoration:none;padding:11px;border-radius:8px;font-weight:700}
    .sidebar nav a.active,.drawer a.active{background:rgba(255,255,255,.12);color:#fff}
    .logout{margin-top:auto;border:0;color:#fff;background:transparent;text-align:left;padding:11px}
    main{min-width:0;margin-left:230px}
    header{position:fixed;top:0;left:230px;right:0;height:68px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 24px;z-index:25}
    .menu{display:none}
    .avatar{width:38px;height:38px;border-radius:50%;background:var(--amber);display:grid;place-items:center;font-weight:800}
    .content{padding:92px 24px 24px}
    .mobile-menu{display:none}
    @media(max-width:700px){
      .sidebar{display:none}
      main{margin-left:0}
      header{left:0;height:58px;padding:0 12px;gap:10px}
      header strong{margin-right:auto;font-size:.95rem}
      .menu{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:8px;background:transparent;color:var(--primary-dark);font-size:1.55rem;cursor:pointer}
      .menu:focus-visible{outline:3px solid var(--beige);outline-offset:2px}
      .content{padding:72px 10px 14px}
      .mobile-menu{display:block;position:fixed;inset:58px 0 0;z-index:40}
      .backdrop{position:absolute;inset:0 0 0 min(300px,82vw);border:0;background:rgba(38,18,42,.45)}
      .drawer{position:relative;width:min(300px,82vw);height:100%;overflow-y:auto;background:#2d1830;padding:16px;display:grid;align-content:start;gap:4px}
      .drawer a{padding:12px;border-radius:8px;color:#dacfdc;text-decoration:none;font-weight:700}
      .drawer a.active{background:rgba(255,255,255,.12);color:#fff}
      .drawer-logout{margin-top:8px;border:0;border-radius:8px;background:transparent;color:#fff;padding:12px;text-align:left;font-weight:700}
      .drawer a:focus-visible,.drawer-logout:focus-visible,.backdrop:focus-visible{outline:3px solid var(--beige);outline-offset:2px}
    }
  `],
})
export class AdminLayoutComponent {
  auth = inject(AuthService);
  router = inject(Router);
  open = signal(false);

  logout(): void {
    this.open.set(false);
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
