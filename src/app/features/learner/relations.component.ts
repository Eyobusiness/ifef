import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';

@Component({
  standalone:true,
  template:`<h1 class="page-title">Mises en relation</h1>
    @for(r of requests();track r.id){<article class="card request"><span class="badge">{{r.status}}</span><h2>{{r.subject}}</h2><p><b>{{companyName(r.companyId)}}</b> · {{r.city}}</p><p>{{r.description}}</p><p>Votre réponse : <strong>{{response(r)}}</strong></p><div class="actions"><button class="btn btn-primary" [disabled]="response(r)!=='En attente'" (click)="respond(r.id,'Acceptée')">Accepter</button><button class="btn btn-secondary" [disabled]="response(r)!=='En attente'" (click)="respond(r.id,'Refusée')">Refuser</button></div></article>}@empty{<div class="empty card"><h2>Aucune demande</h2><p>Les mises en relation validées par l’IFEF apparaîtront ici.</p></div>}@if(toast()){<div class="toast">{{toast()}}</div>}`,
  styles:[`.request{padding:18px;margin-bottom:12px}.request h2{font-family:'Manrope';margin:12px 0 6px}.request p{color:var(--muted)}.actions{display:flex;gap:8px}@media(max-width:700px){.actions{display:grid}.actions .btn{width:100%}}`]
})
export class LearnerRelationsComponent {
  auth=inject(AuthService);store=inject(StoreService);toast=signal('');
  learnerId=this.auth.learner().id;
  requests=()=>this.store.recruitmentRequests().filter(r=>r.learnerIds.includes(this.learnerId)&&r.status!=='Brouillon');
  companyName=(id:string)=>this.store.companies().find(c=>c.id===id)?.name||'Entreprise partenaire';
  response=(request:{learnerResponses?:Record<string,'Acceptée'|'Refusée'|'En attente'>})=>request.learnerResponses?.[this.learnerId]||'En attente';
  respond(requestId:string,response:'Acceptée'|'Refusée'){this.store.respondToRequest(requestId,this.learnerId,response);this.toast.set('Votre réponse a été enregistrée');setTimeout(()=>this.toast.set(''),3000)}
}
