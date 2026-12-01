import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';
import { PortfolioItem } from '../../core/models/models';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <div class="page-head">
      <div><span class="eyebrow">Votre savoir-faire en images</span><h1 class="page-title">Mes réalisations</h1></div>
      <button class="btn btn-primary" type="button" (click)="startNew()">+ Ajouter une réalisation</button>
    </div>
    @if (items().length) {
      <div class="portfolio-grid">
        @for (item of items(); track item.id) {
          <article class="card portfolio-card">
            <button type="button" class="image-button" (click)="details.set(item)" [attr.aria-label]="'Voir le détail : ' + item.title">
              <img [src]="item.image" [alt]="item.title" loading="lazy">
              <span class="view-label">Voir le détail</span>
            </button>
            <div class="portfolio-copy">
              <div class="badges"><span class="badge">{{ item.specialty }}</span><span class="badge soft">{{ item.type || 'Réalisation' }}</span></div>
              <h2>{{ item.title }}</h2><p>{{ item.description }}</p>
              <small>{{ item.date }}</small>
              <div class="card-actions">
                <button class="btn btn-secondary" type="button" (click)="edit(item)">Modifier</button>
                <button class="btn btn-danger" type="button" (click)="remove(item)">Supprimer</button>
                <button class="text-action" type="button" (click)="details.set(item)">Détail</button>
              </div>
            </div>
          </article>
        }
      </div>
    } @else {
      <section class="empty card"><h2>Votre galerie commence ici</h2><p>Ajoutez une réalisation pour montrer concrètement votre savoir-faire aux entreprises.</p><button class="btn btn-primary" type="button" (click)="startNew()">Ajouter ma première réalisation</button></section>
    }

    @if (editing()) {
      <div class="backdrop" (click)="closeEditor()">
        <form class="modal card" [formGroup]="form" (ngSubmit)="save()" (click)="$event.stopPropagation()">
          <div class="modal-head"><h2>{{ editId() ? 'Modifier la réalisation' : 'Nouvelle réalisation' }}</h2><button class="icon-close" type="button" aria-label="Fermer" (click)="closeEditor()">×</button></div>
          @if (image()) { <img class="preview-image" [src]="image()" alt="Aperçu de la photo de la réalisation"> }
          <div class="field"><label for="work-title">Titre</label><input id="work-title" formControlName="title" placeholder="Ex. Robe confectionnée"></div>
          <div class="field"><label for="work-photo">Photo de la réalisation</label><input id="work-photo" type="file" accept="image/*" (change)="imageChange($event)"><small>Ajoutez une photo nette de votre travail.</small></div>
          <div class="field"><label for="work-description">Description</label><textarea id="work-description" rows="3" formControlName="description"></textarea></div>
          <div class="grid-2">
            <div class="field"><label for="work-specialty">Spécialité</label><select id="work-specialty" formControlName="specialty"><option>Couture</option><option>Pâtisserie</option></select></div>
            <div class="field"><label for="work-type">Type de réalisation</label><select id="work-type" formControlName="type">@for(type of types; track type){<option [value]="type">{{ type }}</option>}</select></div>
            <div class="field"><label for="work-date">Date de réalisation</label><input id="work-date" type="date" formControlName="date"></div>
          </div>
          <div class="field"><label for="work-skills">Compétences utilisées (séparées par des virgules)</label><input id="work-skills" formControlName="skills"></div>
          <div class="modal-actions"><button type="button" class="btn btn-secondary" (click)="closeEditor()">Annuler</button><button type="submit" class="btn btn-primary" [disabled]="form.invalid || !image()">Enregistrer</button></div>
        </form>
      </div>
    }

    @if (details(); as item) {
      <div class="backdrop" (click)="details.set(null)">
        <article class="detail-modal card" (click)="$event.stopPropagation()">
          <button class="icon-close" type="button" aria-label="Fermer le détail" (click)="details.set(null)">×</button>
          <img [src]="item.image" [alt]="item.title">
          <div class="detail-copy"><div class="badges"><span class="badge">{{ item.specialty }}</span><span class="badge soft">{{ item.type || 'Réalisation' }}</span></div><h2>{{ item.title }}</h2><p>{{ item.description }}</p><p><strong>Date :</strong> {{ item.date }}</p><h3>Compétences utilisées</h3><div class="chips">@for(skill of item.skills; track skill){<span>{{ skill }}</span>}</div></div>
        </article>
      </div>
    }
    @if (toast()) { <div class="toast" role="status">{{ toast() }}</div> }
  `,
  styles: [`
    .page-head,.modal-head{display:flex;justify-content:space-between;align-items:center;gap:12px}
    .page-title,h2,h3{font-family:'Manrope',sans-serif}
    .portfolio-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
    .portfolio-card{overflow:hidden;min-width:0}
    .image-button{position:relative;display:block;width:100%;height:220px;border:0;padding:0;background:var(--bg);cursor:pointer}
    .image-button img{width:100%;height:100%;object-fit:cover}
    .view-label{position:absolute;inset:auto 10px 10px auto;padding:7px 10px;border-radius:8px;background:rgba(35,20,45,.85);color:white}
    .portfolio-copy{padding:16px}
    .badges,.chips{display:flex;flex-wrap:wrap;gap:6px}
    .badge.soft{background:var(--bg);color:var(--primary)}
    .portfolio-copy h2{font-size:1.15rem;margin:12px 0 6px}
    .portfolio-copy p{color:var(--muted);line-height:1.55;min-height:48px}
    .portfolio-copy small{color:var(--muted)}
    .card-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
    .btn-danger{border:1px solid #d5b8b8;color:#8a3030;background:#fff}
    .text-action{border:0;background:transparent;color:var(--primary);font-weight:700}
    .empty{padding:26px;text-align:center}.empty p{color:var(--muted)}
    .backdrop{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:12px;background:rgba(38,18,42,.58)}
    .modal,.detail-modal{position:relative;width:min(680px,100%);max-height:94dvh;overflow:auto;padding:20px;display:grid;gap:14px}
    .modal-head h2{margin:0}.icon-close{border:0;background:transparent;color:var(--primary);font-size:1.8rem;line-height:1;min-width:44px;min-height:44px}
    .field{display:grid;gap:6px;min-width:0}
    .field input,.field select,.field textarea{width:100%;min-height:44px;border:1px solid var(--line);border-radius:9px;padding:9px 11px;font:inherit}
    .field small{color:var(--muted)}
    .preview-image{width:100%;height:190px;object-fit:cover;border-radius:10px}
    .modal-actions{display:flex;justify-content:flex-end;gap:8px}
    .detail-modal{width:min(760px,100%);padding:0;gap:0}
    .detail-modal>.icon-close{position:absolute;right:8px;top:8px;border-radius:50%;background:#fff}
    .detail-modal>img{width:100%;max-height:52vh;object-fit:cover}
    .detail-copy{padding:20px}.detail-copy p{line-height:1.6;color:var(--muted)}
    .chips span{padding:6px 10px;border-radius:999px;background:var(--bg)}
    @media(max-width:900px){.portfolio-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:600px){.page-head{align-items:flex-start;flex-direction:column}.page-head>.btn{width:100%}.portfolio-grid{grid-template-columns:1fr}.image-button{height:240px}.modal,.detail-modal{padding:14px}.detail-modal{padding:0}.modal-actions{display:grid;grid-template-columns:1fr}.modal-actions .btn{width:100%}}
  `],
})
export class LearnerPortfolioComponent {
  private readonly auth = inject(AuthService);
  private readonly store = inject(StoreService);
  private readonly fb = inject(FormBuilder);
  readonly learnerId = this.auth.learner().id;
  readonly items = computed(() => this.store.portfolio().filter(item => item.learnerId === this.learnerId));
  readonly editing = signal(false);
  readonly editId = signal('');
  readonly image = signal('');
  readonly details = signal<PortfolioItem | null>(null);
  readonly toast = signal('');
  readonly types = ['Vêtement confectionné', 'Ensemble traditionnel', 'Gâteau', 'Décoration pâtissière', 'Commande client', 'Autre'];
  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    specialty: ['Couture', Validators.required],
    type: ['Vêtement confectionné', Validators.required],
    date: [new Date().toISOString().slice(0, 10), Validators.required],
    skills: [''],
  });

  startNew(): void {
    this.editId.set('');
    this.image.set('');
    this.form.reset({ title: '', description: '', specialty: 'Couture', type: 'Vêtement confectionné', date: new Date().toISOString().slice(0, 10), skills: '' });
    this.editing.set(true);
  }

  closeEditor(): void {
    this.editing.set(false);
    this.editId.set('');
  }

  imageChange(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.image.set(String(reader.result));
    reader.readAsDataURL(file);
  }

  edit(item: PortfolioItem): void {
    this.editId.set(item.id);
    this.image.set(item.image);
    this.form.patchValue({
      title: item.title,
      description: item.description,
      specialty: item.specialty,
      type: item.type ?? 'Autre',
      date: item.date,
      skills: item.skills.join(', '),
    });
    this.editing.set(true);
  }

  save(): void {
    if (this.form.invalid || !this.image()) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const item: PortfolioItem = {
      id: this.editId() || `P-${Date.now()}`,
      learnerId: this.learnerId,
      title: value.title.trim(),
      description: value.description.trim(),
      specialty: value.specialty,
      type: value.type,
      skills: value.skills.split(',').map(skill => skill.trim()).filter(Boolean),
      date: value.date,
      image: this.image(),
    };
    if (this.editId()) this.store.updatePortfolio(item);
    else this.store.addPortfolio(item);
    this.closeEditor();
    this.notify('Réalisation enregistrée');
  }

  remove(item: PortfolioItem): void {
    if (!window.confirm(`Supprimer la réalisation « ${item.title} » ?`)) return;
    this.store.deletePortfolio(item.id);
    if (this.details()?.id === item.id) this.details.set(null);
    this.notify('Réalisation supprimée');
  }

  private notify(message: string): void {
    this.toast.set(message);
    setTimeout(() => this.toast.set(''), 2500);
  }
}
