import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';

@Component({
  template: `
    <div class="page-head print-controls">
      <div><span class="eyebrow">Aperçu du document</span><h1 class="page-title">Mon CV professionnel</h1></div>
      <button class="btn btn-primary" type="button" (click)="print()">Imprimer mon CV</button>
    </div>
    <article class="cv">
      <aside class="cv-sidebar">
        @if (learner().showPhoto && learner().photo) { <img class="portrait" [src]="learner().photo" alt="Photo professionnelle"> }
        <h1>{{ learner().showName ? learner().firstName + ' ' + learner().lastName : 'Profil professionnel' }}</h1>
        <p class="profession">{{ learner().specialty }}</p>
        <p>{{ learner().city }}</p>
        @if (learner().showAvailability && learner().availability) { <p class="availability">{{ learner().availability }}@if(learner().availability === 'Disponible à partir d’une date' && learner().availableFrom){ · {{ learner().availableFrom }}}</p> }
        <section><h2>Compétences</h2>@for(skill of learner().skills;track skill.name){<div class="skill"><span>{{ skill.name }}</span><small>{{ skill.level }}</small></div>}@empty{<p>Compétences à compléter.</p>}</section>
      </aside>
      <div class="cv-main">
        @if (learner().demo) { <p class="demo-banner">Document de démonstration — données fictives, à remplacer par vos informations.</p> }
        <section><h2>Profil professionnel</h2><p class="summary">{{ learner().description || 'Présentation professionnelle à compléter.' }}</p></section>
        <section>
          <h2>Expériences professionnelles</h2>
          @if (learner().experiences?.length) {
            @for(experience of learner().experiences;track experience.id){<article class="entry"><h3>{{ experience.position }} · {{ experience.organization }}</h3><p class="meta">{{ experience.type }} · {{ experience.startDate }} – {{ experience.current ? 'En cours' : experience.endDate }}</p><p>{{ experience.description }}</p>@if(experience.skills.length){<p><strong>Compétences :</strong> {{ experience.skills.join(', ') }}</p>}</article>}
          } @else { <p class="empty-note">Aucune expérience renseignée. Votre formation et vos réalisations témoignent également de votre parcours.</p> }
        </section>
        <section>
          <h2>Formation et certifications</h2>
          @if (learner().education?.length) {
            @for(record of learner().education;track record.id){<article class="entry"><h3>{{ record.title }}</h3><p class="meta">{{ learner().showSchool ? record.institution : 'Établissement non communiqué' }} · {{ record.year }}</p>@if(record.diploma){<p>{{ record.diploma }}</p>}@if(record.certifications.length){<p><strong>Certifications :</strong> {{ record.certifications.join(', ') }}</p>}</article>}
          } @else { <article class="entry"><h3>Formation professionnelle</h3><p class="meta">{{ learner().showSchool ? learner().school : 'Établissement non communiqué' }} · {{ learner().year }}</p><p>Aucun diplôme ni certification complémentaire renseigné.</p></article> }
        </section>
        @if (learner().showPortfolio) {
          <section>
            <h2>Réalisations professionnelles</h2>
            @if (portfolio().length) {
              <div class="works">@for(item of portfolio();track item.id){<article class="work">@if(item.image){<img [src]="item.image" [alt]="item.title">}<div><h3>{{ item.title }}</h3><p class="meta">{{ item.specialty }} · {{ item.type || 'Réalisation' }} · {{ item.date }}</p><p>{{ item.description }}</p>@if(item.skills.length){<p><strong>Compétences :</strong> {{ item.skills.join(', ') }}</p>}</div></article>}</div>
            } @else { <p class="empty-note">Aucune réalisation renseignée pour le moment.</p> }
          </section>
        }
      </div>
    </article>
  `,
  styles: [`
    .page-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
    .cv{display:grid;grid-template-columns:260px minmax(0,1fr);max-width:980px;min-height:900px;margin:0 auto;background:#fff;border:1px solid var(--line);box-shadow:0 12px 35px rgba(40,26,58,.1);overflow:hidden}
    .cv-sidebar{padding:28px;background:var(--primary);color:#fff}
    .portrait{width:128px;height:128px;border-radius:50%;object-fit:cover;margin:0 auto 18px;border:4px solid rgba(255,255,255,.55)}
    .cv-sidebar h1{text-align:center;font:800 1.6rem/1.2 'Manrope',sans-serif}
    .cv-sidebar>p{text-align:center}.profession{font-weight:800;color:#f1d899}
    .availability{padding:8px;border:1px solid rgba(255,255,255,.35);border-radius:8px;font-size:.86rem}
    .cv-sidebar section{margin-top:32px}.cv-sidebar h2{font:800 .95rem 'Manrope',sans-serif;text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid rgba(255,255,255,.35);padding-bottom:8px}
    .skill{display:flex;justify-content:space-between;gap:8px;margin:11px 0;font-size:.9rem}.skill small{color:#f1d899;text-align:right}
    .cv-main{padding:34px}.cv-main section{margin-bottom:26px}.cv-main h2{font:800 1.12rem 'Manrope',sans-serif;color:var(--primary);border-bottom:1px solid var(--line);padding-bottom:8px}
    .cv-main p{line-height:1.55}.summary{white-space:pre-line}.entry{margin:14px 0}.entry h3,.work h3{margin:0 0 4px;font-size:1rem}
    .meta,.empty-note{color:var(--muted);font-size:.9rem}.meta{margin:3px 0}
    .demo-banner{padding:10px;background:#fff5db;border-left:4px solid var(--amber);font-size:.9rem}
    .works{display:grid;gap:14px}.work{display:grid;grid-template-columns:130px minmax(0,1fr);gap:12px;break-inside:avoid}
    .work img{width:130px;height:100px;object-fit:cover;border-radius:8px}
    @media(max-width:700px){.page-head{align-items:flex-start;gap:10px}.page-head .btn{min-height:44px}.cv{grid-template-columns:1fr;min-height:0}.cv-sidebar{padding:22px}.cv-main{padding:22px}.cv-sidebar section{margin-top:20px}}
    @media print{
      :host{display:block;color:#222}
      .page-head{display:none!important}
      .cv{display:grid;grid-template-columns:230px minmax(0,1fr);max-width:none;min-height:0;margin:0;border:0;box-shadow:none}
      .cv-sidebar{print-color-adjust:exact;-webkit-print-color-adjust:exact}
      .cv-main{padding:20px}
      .work,.entry{break-inside:avoid}
      a,button{display:none!important}
    }
  `],
})
export class LearnerCvComponent {
  private readonly auth = inject(AuthService);
  private readonly store = inject(StoreService);
  readonly learner = computed(() => this.store.learners().find(item => item.id === this.auth.learner().id) ?? this.auth.learner());
  readonly portfolio = computed(() => this.store.portfolio().filter(item => item.learnerId === this.learner().id));

  print(): void {
    window.print();
  }
}
