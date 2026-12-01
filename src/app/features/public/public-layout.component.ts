import { Component,signal } from '@angular/core';
import { RouterLink,RouterLinkActive,RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
@Component({
  standalone:true,imports:[RouterOutlet,RouterLink,RouterLinkActive],
  template:`<header class="public-header">
    <a routerLink="/" class="brand" aria-label="MAKHER, accueil"><span>M</span><strong>MAKHER</strong></a>
    <nav class="desktop-nav" aria-label="Navigation principale">
      <a routerLink="/" fragment="accueil" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Accueil</a>
      <a routerLink="/talents">Découvrir les talents</a>
      <a routerLink="/" fragment="opportunites">Opportunités</a>
      <a routerLink="/" fragment="partenaires">Nos partenaires</a>
      <a routerLink="/" fragment="apropos">À propos</a>
    </nav>
    <div class="header-actions"><a class="btn btn-secondary" routerLink="/connexion">Connexion</a><a class="btn btn-primary" routerLink="/inscription">Créer un compte</a></div>
    <button class="menu-button" type="button" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-label="Ouvrir le menu">☰</button>
  </header>
  @if(open()){<nav class="mobile-nav" aria-label="Menu mobile">
    <a routerLink="/" fragment="accueil" (click)="open.set(false)">Accueil</a>
    <a routerLink="/talents" (click)="open.set(false)">Découvrir les talents</a>
    <a routerLink="/" fragment="opportunites" (click)="open.set(false)">Opportunités</a>
    <a routerLink="/" fragment="partenaires" (click)="open.set(false)">Nos partenaires</a>
    <a routerLink="/" fragment="apropos" (click)="open.set(false)">À propos</a>
    <a routerLink="/connexion" (click)="open.set(false)">Connexion</a>
    <a class="mobile-primary" routerLink="/inscription" (click)="open.set(false)">Créer un compte</a>
  </nav>}
  <router-outlet/>
  <footer><div class="container"><div><strong>MAKHER</strong><p>Avec MAKHER, employer une femme, c’est construire une vie.</p></div><div>© 2026 IFEF — Prototype de démonstration</div></div></footer>`,
  styles:[`:host{display:block;padding-top:76px}.public-header{height:76px;display:flex;align-items:center;gap:24px;padding:0 max(24px,calc((100% - 1180px)/2));background:#fff;border-bottom:1px solid var(--line);position:fixed;inset:0 0 auto;z-index:50}.brand{display:flex;align-items:center;gap:9px;text-decoration:none;margin-right:auto;color:var(--ink)}.brand span{display:grid;place-items:center;width:42px;height:42px;border-radius:10px;background:var(--primary);color:#fff;font-weight:800}.brand strong{font:800 1.05rem 'Manrope';letter-spacing:.08em}.desktop-nav{display:flex;align-items:center;gap:18px}.desktop-nav a{text-decoration:none;font-weight:700;color:var(--muted);font-size:.92rem}.desktop-nav a.active{color:var(--primary)}.header-actions{display:flex;gap:8px}.header-actions .btn{min-height:42px;padding-inline:13px}.menu-button{display:none;border:0;background:transparent;font-size:1.45rem}.mobile-nav{display:none}footer{background:#25183a;color:#fff;margin-top:80px;padding:32px 0}footer .container{display:flex;justify-content:space-between;align-items:center;gap:20px}footer strong{font-size:1.15rem}footer p{margin:6px 0 0;color:#ddd4e8}@media(max-width:900px){:host{padding-top:64px}.public-header{height:64px;padding:0 12px}.brand strong{font-size:.95rem}.desktop-nav,.header-actions{display:none}.menu-button{display:grid;place-items:center;width:44px;height:44px}.mobile-nav{display:grid;position:fixed;z-index:45;top:64px;left:0;right:0;background:#fff;border-bottom:1px solid var(--line);padding:12px;gap:4px;box-shadow:0 16px 30px rgba(42,26,58,.12)}.mobile-nav a{text-decoration:none;padding:12px;border-radius:8px;font-weight:700}.mobile-primary{background:var(--primary);color:#fff;text-align:center}}@media(max-width:700px){footer .container{display:grid}.brand span{width:38px;height:38px}}`]
})
export class PublicLayoutComponent { open=signal(false); }
