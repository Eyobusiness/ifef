import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StoreService } from '../../core/services/store.service';

@Component({
  standalone: true,
  template: `@switch(section()){ @case('dashboard'){
    <h1 class="page-title">Tableau de bord entreprise</h1>
    <section class="metrics"><article class="card"><b>3</b><span>Profils présélectionnés</span></article><article class="card"><b>2</b><span>Demandes envoyées</span></article><article class="card"><b>1</b><span>Entretien programmé</span></article><article class="card"><b>0</b><span>Recrutements confirmés</span></article></section>
    <section class="card notice"><strong>Compte validé</strong><p>Votre entreprise peut consulter les profils publics et soumettre une demande encadrée à l’IFEF.</p></section>
  } @case('talents'){
    <h1 class="page-title">Annuaire des talents</h1>
    <div class="toolbar card"><input [value]="search()" (input)="search.set($any($event.target).value)" placeholder="Nom, compétence ou établissement"><select [value]="specialty()" (change)="specialty.set($any($event.target).value)"><option value="">Toutes spécialités</option><option>Couture</option><option>Pâtisserie</option></select></div>
    <div class="talents">@for(l of filtered();track l.id){<article class="card"><span class="badge">{{l.specialty}}</span><h3>{{l.firstName}} {{l.lastName}}</h3><p>{{l.school}} · {{l.city}}</p><button class="btn btn-secondary" (click)="select(l.id)">{{selected().includes(l.id)?'Présélection ajoutée':'Ajouter à ma sélection'}}</button></article>}</div>
  } @case('demandes'){
    <h1 class="page-title">Demandes de mise en relation</h1><button class="btn btn-primary" (click)="sent.set(true)">Nouvelle demande</button>
    @if(sent()){<article class="card request"><span class="badge">En attente de validation</span><h3>Besoin de profils pour saison de commandes</h3><p>Profils sélectionnés : {{selected().length || 0}}</p></article>}@else{<div class="empty card">Aucune demande pour le moment.</div>}
  }}`,
  styles:[`.page-title{margin-bottom:16px}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.metrics article,.notice{padding:18px}.metrics b{display:block;font-size:1.7rem;color:var(--primary)}.metrics span{color:var(--muted);font-size:.85rem}.notice{margin-top:12px}.notice p{color:var(--muted)}.toolbar{display:flex;gap:8px;padding:10px;margin-bottom:12px}.toolbar input,.toolbar select{min-height:44px;border:1px solid var(--line);border-radius:8px;padding:8px}.toolbar input{flex:1}.talents{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.talents article,.request{padding:16px}.talents h3{margin:12px 0 4px}.talents p{color:var(--muted)}.request{margin-top:12px}@media(max-width:700px){.metrics{grid-template-columns:repeat(2,1fr)}.toolbar{display:grid}.talents{grid-template-columns:1fr}}`]
})
export class CompanyComponent {
  store = inject(StoreService);
  router = inject(Router);
  search = signal('');
  specialty = signal('');
  selected = signal<string[]>([]);
  sent = signal(false);
  section = () => this.router.url.split('/')[2] || 'dashboard';
  filtered = () => this.store.publicLearners().filter(l =>
    (!this.search() || `${l.firstName} ${l.lastName} ${l.school} ${l.skills.join(' ')}`.toLowerCase().includes(this.search().toLowerCase())) &&
    (!this.specialty() || l.specialty === this.specialty())
  );
  select(id: string) { this.selected.update(ids => ids.includes(id) ? ids : [...ids, id]); }
}
