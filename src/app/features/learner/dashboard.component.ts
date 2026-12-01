import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';

@Component({
  imports: [RouterLink],
  template: `
    <section class="welcome card">
      <div>
        <span class="eyebrow">Votre tableau de bord</span>
        <h1>Bonjour, {{ learner().firstName }} 👋</h1>
        <p>{{ learner().specialty }} · {{ learner().status }}</p>
      </div>
      <div class="progress" [style.background]="'conic-gradient(var(--amber) 0 ' + completion() + '%,var(--rose) ' + completion() + '% 100%)'" [attr.aria-label]="'Profil complété à ' + completion() + ' pour cent'">
        <b>{{ completion() }}%</b><small>Profil complété</small>
      </div>
    </section>
    <section class="stats">
      <article class="card"><b>{{ portfolioCount() }}</b><span>Réalisations</span></article>
      <article class="card"><b>{{ applicationsCount() }}</b><span>Candidatures</span></article>
      <article class="card"><b>{{ appointmentsCount() }}</b><span>Rendez-vous</span></article>
    </section>
    <section class="quick">
      <div class="section-head"><h2>Actions rapides</h2><a routerLink="/espace/mon-profil" class="text-link">Compléter mon profil</a></div>
      <div class="quick-links">
        <a routerLink="/espace/mon-profil" class="card action">Mon profil professionnel <span>›</span></a>
        <a routerLink="/espace/mon-portfolio" class="card action">Ajouter une réalisation <span>›</span></a>
        <a routerLink="/espace/offres" class="card action">Voir les offres <span>›</span></a>
        <a routerLink="/espace/mon-cv" class="card action">Aperçu de mon CV <span>›</span></a>
      </div>
    </section>
    <section class="recent">
      <div class="section-head"><h2>Dernières offres</h2><a routerLink="/espace/offres">Voir tout</a></div>
      @for (job of jobs(); track job.id) {
        <article class="card job">
          <div><span class="badge">{{ job.specialty }}</span><h3>{{ job.title }}</h3><p>{{ job.organization }} · {{ job.location }}</p></div>
          <a routerLink="/espace/offres" class="btn btn-secondary">Voir</a>
        </article>
      }
    </section>
  `,
  styles: [`
    .welcome{padding:22px;display:flex;justify-content:space-between;align-items:center}
    .welcome h1{font-family:'Manrope';margin:8px 0}
    .welcome p{color:var(--muted)}
    .progress{width:100px;height:100px;border-radius:50%;display:grid;place-content:center;text-align:center;flex:none}
    .progress b{font-size:1.3rem}.progress small{width:70px;color:var(--muted);font-size:.7rem}
    .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0}
    .stats article{padding:18px;display:grid}.stats b{font-size:1.7rem;color:var(--primary)}.stats span{color:var(--muted)}
    .section-head{display:flex;justify-content:space-between;align-items:center}
    .quick h2,.recent h2{font-family:'Manrope';font-size:1.2rem}
    .quick-links{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
    .action{padding:16px;text-decoration:none;font-weight:800;display:flex;justify-content:space-between;gap:8px}
    .action span{color:var(--primary)}.text-link,.section-head>a{color:var(--primary);font-weight:800}
    .job{padding:14px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center}
    .job h3{margin:8px 0 2px}.job p{margin:0;color:var(--muted)}
    @media(max-width:900px){.quick-links{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:700px){.welcome{align-items:flex-start}.progress{width:82px;height:82px}.stats{grid-template-columns:repeat(3,minmax(0,1fr))}.stats article{padding:12px}.quick-links{grid-template-columns:1fr 1fr}.action{min-height:88px}.job{align-items:flex-end}}
  `],
})
export class LearnerDashboardComponent {
  private readonly auth = inject(AuthService);
  private readonly store = inject(StoreService);
  readonly learner = computed(() => this.store.learners().find(item => item.id === this.auth.learner().id) ?? this.auth.learner());
  readonly portfolioCount = computed(() => this.store.portfolio().filter(item => item.learnerId === this.learner().id).length);
  readonly applicationsCount = computed(() => this.store.applications().filter(item => item.learnerId === this.learner().id).length);
  readonly appointmentsCount = computed(() => this.store.appointments().filter(item => item.learnerId === this.learner().id && item.status !== 'Annulé').length);
  readonly jobs = computed(() => this.store.jobs().filter(job => job.published).slice(0, 3));
  readonly completion = computed(() => this.store.profileCompletion(this.learner().id));
}
