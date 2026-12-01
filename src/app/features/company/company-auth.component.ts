import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';
import { Company } from '../../core/models/models';

@Component({
  standalone:true,
  imports:[ReactiveFormsModule,RouterLink],
  template:`<main class="auth"><a routerLink="/" class="brand" aria-label="Retour à l’accueil"><img class="official-logo" src="/icons/Logo MakHer.png" alt="MakHer"></a><section class="card">
    <span class="eyebrow">Espace partenaire</span><h1>{{registering()?'Créer mon compte entreprise':'Connexion entreprise'}}</h1>
    @if(registering()){
      <form [formGroup]="registerForm" (ngSubmit)="register()">
        <div class="grid-2"><div class="field"><label for="company-name">Nom de l’entreprise *</label><input id="company-name" formControlName="name" autocomplete="organization"></div><div class="field"><label for="company-sector">Secteur d’activité *</label><input id="company-sector" formControlName="sector"></div></div>
        <div class="grid-2"><div class="field"><label>Nom du responsable *</label><input formControlName="contactName"></div><div class="field"><label>Fonction *</label><input formControlName="contactRole"></div></div>
        <div class="grid-2"><div class="field"><label for="company-email">E-mail professionnel *</label><input id="company-email" type="email" formControlName="email" autocomplete="email"></div><div class="field"><label for="company-phone">Téléphone professionnel *</label><input id="company-phone" type="tel" formControlName="phone" autocomplete="tel"></div></div>
        <div class="grid-2"><div class="field"><label>Ville *</label><input formControlName="city"></div><div class="field"><label>Adresse professionnelle *</label><input formControlName="address"></div></div>
        <div class="grid-2"><div class="field"><label>Mot de passe *</label><input [type]="showPassword()?'text':'password'" formControlName="password"></div><div class="field"><label>Confirmation *</label><input [type]="showPassword()?'text':'password'" formControlName="confirmation"></div></div>
        <button type="button" class="show" (click)="showPassword.set(!showPassword())">{{showPassword()?'Masquer':'Afficher'}} les mots de passe</button>
        <div class="field"><label>Site web</label><input formControlName="website"></div><div class="field"><label>Description</label><textarea formControlName="description"></textarea></div>
        <label class="accept"><input type="checkbox" formControlName="accepted"> J’accepte les conditions d’utilisation *</label>
        @if(error()){<p class="error" role="alert">{{error()}}</p>}<button class="btn btn-primary" [disabled]="registerForm.invalid||submitting()">{{submitting()?'Création…':'Créer mon compte'}}</button>
      </form><p class="switch">Déjà partenaire ? <a routerLink="/entreprise/connexion">Se connecter</a></p>
    }@else{
      <form [formGroup]="loginForm" (ngSubmit)="login()"><div class="field"><label>E-mail professionnel</label><input type="email" formControlName="email"></div><div class="field"><label>Mot de passe</label><div class="password"><input [type]="showPassword()?'text':'password'" formControlName="password"><button type="button" (click)="showPassword.set(!showPassword())">{{showPassword()?'Masquer':'Afficher'}}</button></div></div>@if(error()){<p class="error">{{error()}}</p>}<button class="btn btn-primary" [disabled]="loginForm.invalid||submitting()">Se connecter</button></form>
      <p class="switch">Nouvelle entreprise ? <a routerLink="/entreprise/inscription">Créer un compte</a></p><div class="demo"><small>Démonstration : contact@atelier-nkeme.demo / Demo123!</small></div>
    }
  </section></main>`,
  styles:[`.auth{min-height:100dvh;background:var(--bg);display:grid;place-items:center;padding:84px 20px 20px}.brand{position:absolute;top:22px;left:max(24px,calc((100% - 1180px)/2));text-decoration:none}.card{width:min(720px,100%);padding:24px;border-radius:16px}.card h1{font-family:'Manrope';margin:8px 0 20px}.auth form{display:grid;gap:12px}.show{justify-self:start;border:0;background:transparent;color:var(--primary);font-weight:700}.accept{display:flex;gap:8px}.password{display:flex}.password input{flex:1}.password button{border:1px solid var(--line);border-left:0;background:#fff}.error{color:var(--danger);font-weight:700}.switch{text-align:center}.switch a{color:var(--primary);font-weight:800}.demo{text-align:center;color:var(--muted)}@media(max-width:700px){.auth{padding:76px 12px 20px}.brand{top:12px;left:12px}.card{padding:16px}}`]
})
export class CompanyAuthComponent {
  private fb=inject(FormBuilder);private auth=inject(AuthService);private store=inject(StoreService);private router=inject(Router);
  registering=signal(this.router.url.includes('inscription'));showPassword=signal(false);submitting=signal(false);error=signal('');
  loginForm=this.fb.nonNullable.group({email:['',[Validators.required,Validators.email]],password:['',[Validators.required]]});
  registerForm=this.fb.nonNullable.group({
    name:['',[Validators.required]],sector:['',[Validators.required]],contactName:['',[Validators.required]],contactRole:['',[Validators.required]],
    email:['',[Validators.required,Validators.email]],phone:['',[Validators.required,Validators.pattern(/^\+?[0-9\s]{8,20}$/)]],
    city:['',[Validators.required]],address:['',[Validators.required]],password:['',[Validators.required,Validators.minLength(8)]],
    confirmation:['',[Validators.required]],website:[''],description:[''],accepted:[false,[Validators.requiredTrue]]
  });
  login(){this.error.set('');this.submitting.set(true);const v=this.loginForm.getRawValue();const role=this.auth.login(v.email,v.password);setTimeout(()=>{this.submitting.set(false);if(role==='company')this.router.navigate(['/entreprise/dashboard']);else this.error.set('E-mail ou mot de passe incorrect.');},250)}
  register(){if(this.registerForm.invalid)return;const v=this.registerForm.getRawValue();if(v.password!==v.confirmation){this.error.set('Les mots de passe ne correspondent pas.');return}
    if(this.store.companies().some(c=>c.email.toLowerCase()===v.email.toLowerCase())){this.error.set('Cette adresse e-mail est déjà utilisée.');return}
    this.submitting.set(true);const company:Company={id:`C${Date.now()}`,name:v.name,sector:v.sector,contactName:v.contactName,contactRole:v.contactRole,email:v.email,phone:v.phone,city:v.city,address:v.address,website:v.website,description:v.description,logo:'',password:v.password,status:'En attente'};
    this.store.upsertCompany(company);this.auth.loginCompany(company.id);setTimeout(()=>this.router.navigate(['/entreprise/dashboard']),250);
  }
}
