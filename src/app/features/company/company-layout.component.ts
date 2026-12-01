import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `<div class="company-shell">
    <aside><a routerLink="/entreprise/dashboard" class="brand">MAKHER</a><small>Espace entreprise</small>
      <nav><a routerLink="/entreprise/dashboard" routerLinkActive="active">Tableau de bord</a><a routerLink="/entreprise/talents" routerLinkActive="active">Annuaire des talents</a><a routerLink="/entreprise/demandes" routerLinkActive="active">Mes demandes</a></nav>
      <button type="button" (click)="logout()">Déconnexion</button>
    </aside><main><header><strong>Espace recruteur</strong></header><div class="content"><router-outlet /></div></main>
  </div>`,
  styles:[`.company-shell{min-height:100dvh}.company-shell aside{position:fixed;inset:0 auto 0 0;width:230px;background:#fff;border-right:1px solid var(--line);padding:20px;display:flex;flex-direction:column}.brand{text-decoration:none;font:800 1.2rem 'Manrope';color:var(--primary)}aside small{color:var(--muted);margin:4px 0 24px}.company-shell nav{display:grid;gap:5px}.company-shell nav a{padding:11px;text-decoration:none;border-radius:8px;color:var(--muted);font-weight:700}.company-shell nav a.active{background:var(--rose);color:var(--primary)}aside button{margin-top:auto;border:0;background:transparent;color:var(--danger);text-align:left;font-weight:800;padding:12px}.company-shell main{margin-left:230px}.company-shell header{height:68px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;padding:0 24px}.content{padding:92px 24px 24px}@media(max-width:700px){.company-shell aside{width:76px;padding:12px 8px}.brand{font-size:.72rem}.company-shell aside small{display:none}.company-shell nav a{font-size:0;min-height:44px}.company-shell nav a:first-letter{font-size:.9rem}.company-shell aside button{font-size:0}.company-shell main{margin-left:76px}.company-shell header{height:58px;padding:0 12px}.content{padding:72px 10px 14px}}`]
})
export class CompanyLayoutComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  logout() { this.auth.logout(); this.router.navigate(['/connexion']); }
}
