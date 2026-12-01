import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PortfolioItem } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';

@Component({
  imports: [RouterLink],
  template: `
    <main class="container page">
      <a routerLink="/talents" class="back">← Retour à l’annuaire</a>
      @if (learner(); as profile) {
        <article class="profile card">
          <aside>
            @if (profile.showPhoto && profile.photo) {
              <img class="photo" [src]="profile.photo" [alt]="'Photo professionnelle de ' + (profile.showName ? profile.firstName + ' ' + profile.lastName : 'la candidate')">
            } @else {
              <div class="photo placeholder" aria-hidden="true">{{ profile.showName ? profile.firstName[0] : 'M' }}</div>
            }
            <span class="badge">{{ profile.specialty }}</span>
            <p class="city">{{ profile.city }}</p>
            @if (profile.showAvailability && profile.availability) {
              <span class="availability">{{ profile.availability }}@if(profile.availability === 'Disponible à partir d’une date' && profile.availableFrom){ · {{ profile.availableFrom }}}</span>
            }
          </aside>
          <section class="profile-copy">
            <span class="eyebrow">{{ profile.specialty }} · {{ profile.city }}</span>
            <h1>{{ profile.showName ? profile.firstName + ' ' + profile.lastName : 'Profil professionnel' }}</h1>
            @if (profile.demo) { <p class="demo-note">Profil de démonstration — informations fictives.</p> }
            <p class="description">{{ profile.description }}</p>
            <div class="section-block"><h2>Compétences</h2>
              @if(profile.skills.length){<div class="skills">@for(skill of profile.skills;track skill.name){<span class="skill"><strong>{{ skill.name }}</strong><small>{{ skill.level }}</small></span>}</div>}@else{<p class="muted">Les compétences seront ajoutées par la candidate.</p>}
            </div>
            @if(profile.experiences?.length){<div class="section-block"><h2>Expériences professionnelles</h2><div class="timeline">@for(experience of profile.experiences;track experience.id){<article><span class="badge soft">{{ experience.type }}</span><h3>{{ experience.position }}</h3><p class="muted">{{ experience.organization }} · {{ experience.startDate }} – {{ experience.current ? 'En cours' : experience.endDate }}</p><p>{{ experience.description }}</p><div class="chips">@for(skill of experience.skills;track skill){<span>{{ skill }}</span>}</div></article>}</div></div>}
            <div class="section-block"><h2>Formation</h2>
              @if(profile.showSchool){<p class="education-baseline"><strong>{{ profile.school }}</strong> · {{ profile.year }}</p>}
              @if(profile.education?.length){@for(record of profile.education;track record.id){<article class="education"><h3>{{ record.title }}</h3><p class="muted">{{ profile.showSchool ? record.institution : 'Établissement non communiqué' }} · {{ record.year }}</p>@if(record.diploma){<p>{{ record.diploma }}</p>}@if(record.certifications.length){<div class="chips">@for(certification of record.certifications;track certification){<span>{{ certification }}</span>}</div>}</article>}}
              @else{<p class="muted">Aucun diplôme ni certification complémentaire n’a été renseigné.</p>}
            </div>
            @if (canRequest()) {
              <button class="btn btn-primary request-button" type="button" (click)="requestRelation(profile.id)">Demander une mise en relation</button>
              <p class="privacy-note">Votre demande passera par l’IFEF et restera soumise à l’accord de la candidate.</p>
            } @else if (auth.isCompany() && auth.company().status !== 'Validé') {
              <p class="privacy-note">La mise en relation est réservée aux entreprises partenaires validées par l’IFEF.</p>
            }
          </section>
        </article>

        @if (profile.showPortfolio) {
          <section class="portfolio-section">
            <div class="section-heading"><span class="eyebrow">Savoir-faire en images</span><h2>Mes réalisations</h2></div>
            @if (portfolio().length) {
              <div class="portfolio">
                @for (item of portfolio(); track item.id) {
                  <button class="portfolio-card card" type="button" (click)="selectedWork.set(item)" [attr.aria-label]="'Afficher le détail de ' + item.title">
                    <img [src]="item.image" [alt]="item.title" loading="lazy">
                    <span class="work-copy"><span class="badge">{{ item.specialty }}</span><strong>{{ item.title }}</strong><small>{{ item.type || 'Réalisation' }} · {{ item.date }}</small><span>{{ item.description }}</span></span>
                  </button>
                }
              </div>
            } @else { <div class="empty card">Aucune réalisation publique pour le moment.</div> }
          </section>
        }
      } @else {
        <div class="empty card">Profil indisponible ou privé.</div>
      }
    </main>
    @if (selectedWork(); as item) {
      <div class="backdrop" (click)="selectedWork.set(null)">
        <article class="work-modal card" (click)="$event.stopPropagation()">
          <button class="close" type="button" aria-label="Fermer le détail" (click)="selectedWork.set(null)">×</button>
          <img [src]="item.image" [alt]="item.title">
          <div class="work-modal-copy"><span class="badge">{{ item.specialty }}</span><h2>{{ item.title }}</h2><p>{{ item.description }}</p><p><strong>Type :</strong> {{ item.type || 'Réalisation' }} · <strong>Date :</strong> {{ item.date }}</p><h3>Compétences utilisées</h3><div class="chips">@for(skill of item.skills;track skill){<span>{{ skill }}</span>}</div></div>
        </article>
      </div>
    }
  `,
  styles: [`
    .page{padding-top:36px;padding-bottom:48px}.back{text-decoration:none;font-weight:700;color:var(--primary)}
    .profile{display:grid;grid-template-columns:270px minmax(0,1fr);gap:30px;margin-top:16px;padding:24px}
    .photo{width:100%;height:280px;object-fit:cover;border-radius:16px;background:var(--rose)}
    .placeholder{display:grid;place-items:center;color:var(--primary);font-size:5rem;font-weight:800}
    .profile aside>.badge{display:inline-block;margin-top:14px}
    .city,.muted,.privacy-note{color:var(--muted)}
    .availability{display:inline-block;padding:8px 11px;border-radius:999px;background:#f4ead1;color:#583b13;font-weight:700;font-size:.88rem;line-height:1.4}
    .profile-copy{min-width:0}.profile h1{font-family:'Manrope';font-size:clamp(1.7rem,4vw,2.4rem);margin:7px 0}
    .description{line-height:1.75;color:var(--muted);white-space:pre-line}
    .demo-note{padding:9px 12px;border-left:3px solid var(--amber);background:var(--bg);color:var(--muted)}
    .section-block{margin-top:22px}.section-block h2,.section-heading h2{font-family:'Manrope';font-size:1.2rem;margin:0 0 10px}
    .skills,.chips{display:flex;flex-wrap:wrap;gap:8px}
    .skill{display:grid;gap:3px;background:var(--bg);border-radius:11px;padding:10px 12px}.skill small{color:var(--muted)}
    .timeline{display:grid;gap:12px}.timeline article,.education{padding:14px;border:1px solid var(--line);border-radius:12px}
    .timeline h3,.education h3{margin:8px 0 4px}.timeline p,.education p{margin:6px 0;line-height:1.55}
    .badge.soft{background:var(--bg);color:var(--primary)}
    .chips span{padding:5px 9px;border-radius:999px;background:var(--bg);font-size:.84rem}
    .education-baseline{margin:0 0 10px}.education{margin-top:10px}
    .request-button{margin-top:24px;min-height:48px}.privacy-note{font-size:.9rem}
    .portfolio-section{margin-top:32px}.section-heading{margin:0 0 14px}
    .portfolio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
    .portfolio-card{display:block;width:100%;padding:0;text-align:left;overflow:hidden;color:inherit;cursor:pointer}
    .portfolio-card img{display:block;width:100%;height:210px;object-fit:cover}
    .work-copy{display:grid;gap:8px;padding:14px}.work-copy strong{font-size:1.05rem}.work-copy small,.work-copy>span:last-child{color:var(--muted);line-height:1.5}
    .backdrop{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:12px;background:rgba(38,18,42,.58)}
    .work-modal{position:relative;width:min(760px,100%);max-height:94dvh;overflow:auto;padding:0}
    .work-modal>img{width:100%;max-height:55vh;object-fit:cover}
    .work-modal-copy{padding:20px}.work-modal-copy h2{margin:10px 0}
    .close{position:absolute;right:10px;top:10px;min-width:44px;min-height:44px;border:0;border-radius:50%;background:#fff;color:var(--primary);font-size:1.7rem}
    .empty{padding:22px}
    @media(max-width:850px){.portfolio{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:650px){.profile{grid-template-columns:1fr;padding:16px;gap:18px}.photo{height:250px}.portfolio{grid-template-columns:1fr}.portfolio-card img{height:240px}.work-modal-copy{padding:16px}}
  `],
})
export class TalentDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly store = inject(StoreService);
  readonly auth = inject(AuthService);
  readonly selectedWork = signal<PortfolioItem | null>(null);
  readonly learner = computed(() => this.store.learners().find(item => item.id === this.route.snapshot.paramMap.get('id') && item.publicProfile));
  readonly portfolio = computed(() => this.store.portfolio().filter(item => item.learnerId === this.learner()?.id && this.learner()?.showPortfolio));
  readonly canRequest = computed(() => this.auth.isCompany() && this.auth.company().status === 'Validé' && Boolean(this.learner()?.allowContact));

  requestRelation(learnerId: string): void {
    if (!this.canRequest()) return;
    const companyId = this.auth.company().id;
    if (!this.store.selectionsFor(companyId).includes(learnerId)) this.store.toggleSelection(companyId, learnerId);
    this.router.navigate(['/entreprise/demandes']);
  }
}
