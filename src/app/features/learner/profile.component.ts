import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  AvailabilityStatus,
  EducationRecord,
  ExperienceType,
  Learner,
  ProfessionalExperience,
  ProfessionalSkill,
  SkillLevel,
} from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <div class="page-head">
      <div>
        <span class="eyebrow">Votre mini-portfolio professionnel</span>
        <h1 class="page-title">Mon profil professionnel</h1>
      </div>
      <a class="btn btn-secondary" [href]="'/talents/' + learner().id" target="_blank" rel="noreferrer">Aperçu public</a>
    </div>
    @if (learner().demo) { <p class="demo-banner">Compte de démonstration — ces informations sont fictives et servent uniquement à illustrer le profil MAKHER.</p> }

    <section class="completion card" aria-labelledby="completion-title">
      <div class="completion-copy">
        <div>
          <span class="eyebrow">Votre profil MAKHER</span>
          <h2 id="completion-title">Complétion du profil</h2>
        </div>
        <strong>{{ completion() }}%</strong>
      </div>
      <progress [value]="completion()" max="100" aria-label="Complétion du profil"></progress>
      @if (recommendations().length) {
        <ul class="recommendations">
          @for (recommendation of recommendations(); track recommendation) {
            <li>{{ recommendation }}</li>
          }
        </ul>
      } @else {
        <p class="success-note">Votre profil présente déjà les informations essentielles aux recruteurs.</p>
      }
    </section>

    <section class="card section-card">
      <div class="section-heading">
        <div>
          <span class="eyebrow">Identité professionnelle</span>
          <h2>Informations générales</h2>
        </div>
        <button class="btn btn-primary" type="button" (click)="saveProfile()">Enregistrer</button>
      </div>
      <form [formGroup]="profileForm" (ngSubmit)="saveProfile()">
        <div class="identity">
          @if (photo()) {
            <img class="avatar" [src]="photo()" [alt]="'Photo de ' + learner().firstName + ' ' + learner().lastName">
          } @else {
            <div class="avatar placeholder" aria-hidden="true">{{ learner().firstName[0] }}</div>
          }
          <div class="photo-control">
            <label for="profile-photo">Photo professionnelle</label>
            <input id="profile-photo" type="file" accept="image/*" (change)="photoChange($event)">
            <small>Choisissez une photo claire qui vous représente professionnellement.</small>
          </div>
        </div>
        <div class="fields">
          <div class="field"><label for="profile-name">Nom et prénom</label><input id="profile-name" formControlName="name"></div>
          <div class="field"><label for="profile-city">Ville de résidence</label><input id="profile-city" formControlName="city"></div>
          <div class="field"><label for="profile-specialty">Spécialité</label><select id="profile-specialty" formControlName="specialty"><option>Couture</option><option>Pâtisserie</option></select></div>
          <div class="field"><label for="profile-school">Établissement de formation</label><input id="profile-school" formControlName="school"></div>
          <div class="field"><label for="profile-year">Année de formation</label><input id="profile-year" type="number" min="1990" [max]="currentYear" formControlName="year"></div>
          <div class="field"><label for="profile-status">Statut professionnel</label><select id="profile-status" formControlName="status"><option>En recherche d’emploi</option><option>En activité salariée</option><option>Entrepreneure</option><option>En stage</option><option>En formation complémentaire</option><option>Situation à confirmer</option></select></div>
          <div class="field full"><label for="profile-description">Présentation professionnelle</label><textarea id="profile-description" rows="4" maxlength="400" formControlName="description" placeholder="Présentez votre savoir-faire, votre approche et votre objectif professionnel."></textarea><small>{{ profileForm.controls.description.value.length }}/400 caractères</small></div>
        </div>
        <button class="btn btn-primary mobile-save" type="submit">Enregistrer mes informations</button>
      </form>
    </section>

    <section class="card section-card">
      <div class="section-heading">
        <div><span class="eyebrow">Savoir-faire</span><h2>Compétences</h2></div>
      </div>
      <form class="add-form" [formGroup]="skillForm" (ngSubmit)="addSkill()">
        <div class="field"><label for="skill-name">Nouvelle compétence</label><input id="skill-name" formControlName="name" placeholder="Ex. Coupe et assemblage"></div>
        <div class="field"><label for="skill-level">Niveau</label><select id="skill-level" formControlName="level">@for(level of skillLevels; track level){<option [value]="level">{{ level }}</option>}</select></div>
        <button class="btn btn-primary" type="submit" [disabled]="skillForm.invalid">Ajouter</button>
      </form>
      @if (skillSuggestions().length) {
        <div class="suggestions"><span>Suggestions pour {{ learner().specialty }} :</span>@for(suggestion of skillSuggestions();track suggestion){<button class="suggestion" type="button" (click)="addSuggestedSkill(suggestion)">+ {{ suggestion }}</button>}</div>
      }
      @if (learner().skills.length) {
        <div class="skills-list">
          @for (skill of learner().skills; track $index; let i = $index) {
            <div class="skill-row">
              <div class="field"><label [for]="'skill-edit-name-' + i">Compétence {{ i + 1 }}</label><input [id]="'skill-edit-name-' + i" [value]="skill.name" #skillName></div>
              <div class="field"><label [for]="'skill-edit-level-' + i">Niveau</label><select [id]="'skill-edit-level-' + i" [value]="skill.level" #skillLevel>@for(level of skillLevels; track level){<option [value]="level">{{ level }}</option>}</select></div>
              <div class="skill-actions"><button class="btn btn-secondary" type="button" (click)="updateSkill(i, skillName.value, skillLevel.value)">Enregistrer</button><button class="btn btn-danger" type="button" (click)="removeSkill(i)" [attr.aria-label]="'Supprimer ' + skill.name">Supprimer</button></div>
            </div>
          }
        </div>
      } @else {
        <p class="empty-note">Ajoutez vos compétences pour aider les entreprises à reconnaître votre savoir-faire.</p>
      }
    </section>

    <section class="card section-card">
      <div class="section-heading"><div><span class="eyebrow">Parcours professionnel</span><h2>Expériences professionnelles</h2></div></div>
      @if (learner().experiences?.length) {
        <div class="timeline">
          @for (experience of learner().experiences; track experience.id) {
            <article class="timeline-item">
              <div class="timeline-copy"><span class="badge">{{ experience.type }}</span><h3>{{ experience.position }}</h3><p class="muted">{{ experience.organization }} · {{ experience.startDate }} – {{ experience.current ? 'En cours' : experience.endDate }}</p><p>{{ experience.description }}</p><div class="chips">@for(skill of experience.skills; track skill){<span>{{ skill }}</span>}</div></div>
              <button class="btn btn-danger" type="button" (click)="removeExperience(experience.id)" [attr.aria-label]="'Supprimer l’expérience chez ' + experience.organization">Supprimer</button>
            </article>
          }
        </div>
      } @else {
        <div class="encouragement"><strong>Votre expérience commence aussi par votre formation et vos réalisations.</strong><p>Vous pouvez compléter cette section lorsque vous aurez un stage, un emploi, un apprentissage ou une expérience pratique à présenter.</p></div>
      }
      <form class="entry-form" [formGroup]="experienceForm" (ngSubmit)="addExperience()">
        <h3>Ajouter une expérience</h3>
        <div class="fields">
          <div class="field"><label for="experience-org">Atelier ou entreprise</label><input id="experience-org" formControlName="organization"></div>
          <div class="field"><label for="experience-position">Poste occupé</label><input id="experience-position" formControlName="position"></div>
          <div class="field"><label for="experience-type">Type d’expérience</label><select id="experience-type" formControlName="type">@for(type of experienceTypes; track type){<option [value]="type">{{ type }}</option>}</select></div>
          <div class="field"><label for="experience-start">Date de début</label><input id="experience-start" type="date" formControlName="startDate"></div>
          @if (!experienceForm.controls.current.value) {
            <div class="field"><label for="experience-end">Date de fin</label><input id="experience-end" type="date" formControlName="endDate"><small>Renseignez une date de fin ou indiquez que l’expérience est en cours.</small></div>
          }
          <label class="check-field"><input type="checkbox" formControlName="current"> Expérience en cours</label>
          <div class="field full"><label for="experience-description">Missions réalisées</label><textarea id="experience-description" rows="3" formControlName="description"></textarea></div>
          <div class="field full"><label for="experience-skills">Compétences acquises (séparées par des virgules)</label><input id="experience-skills" formControlName="skills"></div>
        </div>
        <button class="btn btn-primary" type="submit" [disabled]="experienceForm.invalid">Ajouter cette expérience</button>
      </form>
    </section>

    <section class="card section-card">
      <div class="section-heading"><div><span class="eyebrow">Apprentissage</span><h2>Formation et certifications</h2></div></div>
      @if (learner().education?.length) {
        <div class="education-list">
          @for (record of learner().education; track record.id) {
            <article class="education-row"><div><h3>{{ record.title }}</h3><p class="muted">{{ record.institution }} · {{ record.year }}</p>@if(record.diploma){<p>{{ record.diploma }}</p>}@if(record.certifications.length){<ul>@for(certification of record.certifications; track certification){<li>{{ certification }}</li>}</ul>}</div><button class="btn btn-danger" type="button" (click)="removeEducation(record.id)" [attr.aria-label]="'Supprimer ' + record.title">Supprimer</button></article>
          }
        </div>
      } @else {
        <div class="encouragement"><strong>{{ learner().school }} · {{ learner().year }}</strong><p>Aucun diplôme ni certificat complémentaire n’est renseigné. Ajoutez uniquement les attestations que vous avez réellement obtenues.</p></div>
      }
      <form class="entry-form" [formGroup]="educationForm" (ngSubmit)="addEducation()">
        <h3>Ajouter une formation ou certification</h3>
        <div class="fields">
          <div class="field"><label for="education-title">Nom de la formation</label><input id="education-title" formControlName="title"></div>
          <div class="field"><label for="education-institution">Établissement</label><input id="education-institution" formControlName="institution"></div>
          <div class="field"><label for="education-year">Année</label><input id="education-year" type="number" min="1990" [max]="currentYear" formControlName="year"></div>
          <div class="field"><label for="education-diploma">Diplôme ou attestation (facultatif)</label><input id="education-diploma" formControlName="diploma"></div>
          <div class="field full"><label for="education-certifications">Certifications complémentaires (séparées par des virgules)</label><input id="education-certifications" formControlName="certifications"></div>
        </div>
        <button class="btn btn-primary" type="submit" [disabled]="educationForm.invalid">Ajouter à mon parcours</button>
      </form>
    </section>

    <section class="card section-card">
      <div class="section-heading"><div><span class="eyebrow">Opportunités</span><h2>Ma disponibilité</h2></div></div>
      <form [formGroup]="availabilityForm" (ngSubmit)="saveAvailability()">
        <div class="fields">
          <div class="field"><label for="availability-status">Situation recherchée</label><select id="availability-status" formControlName="availability">@for(option of availabilityOptions; track option){<option [value]="option">{{ option }}</option>}</select></div>
          @if(availabilityForm.controls.availability.value === 'Disponible à partir d’une date'){
            <div class="field"><label for="availability-date">Disponible à partir du</label><input id="availability-date" type="date" formControlName="availableFrom">@if(availabilityForm.controls.availableFrom.hasError('required')){<small class="validation">Indiquez votre date de disponibilité.</small>}</div>
          }
          <label class="check-field"><input type="checkbox" formControlName="showAvailability"> Autoriser les entreprises à voir ma disponibilité</label>
        </div>
        <button class="btn btn-primary" type="submit">Enregistrer ma disponibilité</button>
      </form>
    </section>

    @if (saved()) { <div class="toast" role="status">Profil enregistré avec succès</div> }
  `,
  styles: [`
    .page-head,.section-heading,.completion-copy{display:flex;justify-content:space-between;align-items:center;gap:14px}
    .page-title,h2,h3{font-family:'Manrope',sans-serif}
    .completion,.section-card{padding:22px;margin-bottom:16px}
    .completion h2,.section-heading h2{margin:5px 0 0}
    .completion-copy>strong{font-size:1.8rem;color:var(--primary)}
    progress{width:100%;height:12px;margin:12px 0;accent-color:var(--primary)}
    .recommendations{margin:0;padding-left:22px;color:var(--muted);line-height:1.7}
    .success-note,.empty-note,.muted,.photo-control small{color:var(--muted)}
    .demo-banner{padding:10px 12px;border-left:4px solid var(--amber);background:#fff5db;line-height:1.5}
    .identity{display:flex;align-items:center;gap:18px;margin:22px 0}
    .avatar{width:108px;height:108px;flex:none;border-radius:50%;object-fit:cover;background:var(--rose)}
    .placeholder{display:grid;place-items:center;color:var(--primary);font-size:2.4rem;font-weight:800}
    .photo-control{display:grid;gap:7px;min-width:0}
    .photo-control input{width:100%;max-width:100%;min-width:0}
    .fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    .field{display:grid;gap:6px;min-width:0}
    .field input,.field select,.field textarea{width:100%;min-height:44px;border:1px solid var(--line);border-radius:9px;padding:9px 11px;background:#fff;color:inherit;font:inherit}
    .field textarea{resize:vertical}
    .field small{color:var(--muted);text-align:right}
    .full{grid-column:1/-1}
    .mobile-save{display:none;margin-top:16px}
    .add-form{display:grid;grid-template-columns:minmax(0,1fr) minmax(150px,.5fr) auto;align-items:end;gap:12px;margin:18px 0}
    .suggestions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:16px;color:var(--muted);font-size:.9rem}
    .suggestion{min-height:36px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--primary);padding:6px 11px}
    .skills-list,.education-list{display:grid;gap:10px}
    .skill-row,.education-row,.timeline-item{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px;border:1px solid var(--line);border-radius:12px}
    .skill-row .field{flex:1}
    .skill-actions{display:flex;gap:8px;flex-wrap:wrap}
    .btn-danger{border:1px solid #d5b8b8;color:#8a3030;background:#fff}
    .timeline{display:grid;gap:12px;margin:18px 0}
    .timeline-item{align-items:flex-start;border-left:4px solid var(--amber)}
    .timeline-copy{min-width:0}
    .timeline-copy h3,.education-row h3{margin:8px 0 4px}
    .timeline-copy p,.education-row p{margin:6px 0}
    .chips{display:flex;gap:6px;flex-wrap:wrap}
    .chips span{padding:5px 9px;border-radius:999px;background:var(--bg);font-size:.82rem}
    .encouragement{padding:16px;border-radius:12px;background:var(--bg);line-height:1.6}
    .encouragement p{margin:6px 0 0;color:var(--muted)}
    .entry-form{display:grid;gap:14px;margin-top:20px;padding-top:18px;border-top:1px solid var(--line)}
    .entry-form h3{margin:0}
    .check-field{display:flex;align-items:center;gap:10px;min-height:44px}
    .check-field input{width:20px;height:20px;accent-color:var(--primary)}
    @media(max-width:700px){
      .page-head{align-items:flex-start;flex-direction:column}.page-head .btn{width:100%}
      .completion,.section-card{padding:16px}
      .section-heading{align-items:flex-start}
      .identity{align-items:flex-start;flex-direction:column}
      .fields,.add-form{grid-template-columns:1fr}
      .full{grid-column:auto}
      .mobile-save{display:block;width:100%}
      .skill-row,.education-row,.timeline-item{align-items:stretch;flex-direction:column}
      .skill-actions{display:grid;grid-template-columns:1fr 1fr}
      .timeline-item>.btn,.education-row>.btn{align-self:flex-start;min-height:44px}
    }
  `],
})
export class LearnerProfileComponent {
  private readonly auth = inject(AuthService);
  private readonly store = inject(StoreService);
  private readonly fb = inject(FormBuilder);
  readonly learner = computed(() => this.store.learners().find(item => item.id === this.auth.learner().id) ?? this.auth.learner());
  readonly currentYear = new Date().getFullYear();
  readonly saved = signal(false);
  readonly photo = signal(this.learner().photo);
  readonly skillLevels: SkillLevel[] = ['Débutante', 'Intermédiaire', 'Avancée', 'Experte'];
  readonly experienceTypes: ExperienceType[] = ['Stage', 'Emploi', 'Apprentissage', 'Activité indépendante', 'Expérience pratique'];
  readonly availabilityOptions: AvailabilityStatus[] = [
    'Disponible immédiatement',
    'Disponible à partir d’une date',
    'En activité',
    'Recherche de stage',
    'Recherche d’emploi',
    'Recherche de commandes',
    'Disponible pour des missions ponctuelles',
  ];
  readonly profileForm = this.fb.nonNullable.group({
    name: [this.fullName(this.learner()), Validators.required],
    city: [this.learner().city, Validators.required],
    specialty: [this.learner().specialty, Validators.required],
    school: [this.learner().school, Validators.required],
    year: [this.learner().year, Validators.required],
    status: [this.learner().status, Validators.required],
    description: [this.learner().description, Validators.maxLength(400)],
  });
  readonly skillForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    level: ['Intermédiaire' as SkillLevel, Validators.required],
  });
  readonly experienceForm = this.fb.nonNullable.group({
    organization: ['', Validators.required],
    position: ['', Validators.required],
    type: ['Stage' as ExperienceType, Validators.required],
    startDate: ['', Validators.required],
    endDate: [''],
    current: [false],
    description: ['', Validators.required],
    skills: [''],
  });
  readonly educationForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    institution: ['', Validators.required],
    year: [this.currentYear, Validators.required],
    diploma: [''],
    certifications: [''],
  });
  readonly availabilityForm = this.fb.nonNullable.group({
    availability: [(this.learner().availability ?? 'Recherche d’emploi') as AvailabilityStatus, Validators.required],
    availableFrom: [this.learner().availableFrom ?? ''],
    showAvailability: [this.learner().showAvailability ?? false],
  });
  readonly completion = computed(() => this.store.profileCompletion(this.learner().id));
  readonly recommendations = computed(() => {
    const profile = this.learner();
    const recommendations: string[] = [];
    if (!this.photo().trim()) recommendations.push('Ajoutez une photo professionnelle pour rendre votre profil plus attractif.');
    if (!profile.description.trim()) recommendations.push('Rédigez une courte présentation professionnelle.');
    if (!profile.skills.length) recommendations.push('Ajoutez des compétences avec leur niveau.');
    if (!profile.school || !profile.year) recommendations.push('Complétez votre établissement et votre année de formation.');
    if (!this.store.portfolio().some(item => item.learnerId === profile.id)) recommendations.push('Ajoutez vos réalisations pour montrer votre savoir-faire aux entreprises.');
    if (!profile.availability) recommendations.push('Indiquez votre disponibilité et choisissez si elle peut être visible par les entreprises.');
    return recommendations;
  });
  readonly skillSuggestions = computed(() => {
    const suggestions = this.learner().specialty === 'Pâtisserie'
      ? ['Préparation de gâteaux', 'Décoration de cakes', 'Préparation de viennoiseries', 'Réalisation de desserts', 'Gestion des commandes']
      : ['Confection de robes', 'Retouches', 'Prise de mesures', 'Coupe et assemblage', 'Création de vêtements'];
    const existing = new Set(this.learner().skills.map(skill => skill.name.toLocaleLowerCase()));
    return suggestions.filter(skill => !existing.has(skill.toLocaleLowerCase()));
  });

  private fullName(learner: Learner): string {
    return `${learner.firstName} ${learner.lastName}`.trim();
  }

  private updateLearner(changes: Partial<Learner>): void {
    this.store.updateLearner({ ...this.learner(), ...changes });
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    const value = this.profileForm.getRawValue();
    const nameParts = value.name.trim().split(/\s+/);
    this.updateLearner({
      firstName: nameParts.shift() ?? '',
      lastName: nameParts.join(' '),
      city: value.city.trim(),
      specialty: value.specialty,
      school: value.school.trim(),
      year: Number(value.year),
      status: value.status,
      description: value.description.trim(),
      photo: this.photo(),
    });
    this.showSaved();
  }

  photoChange(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.photo.set(String(reader.result));
    reader.readAsDataURL(file);
  }

  addSkill(): void {
    if (this.skillForm.invalid) return;
    const value = this.skillForm.getRawValue();
    const skill: ProfessionalSkill = { name: value.name.trim(), level: value.level };
    if (!skill.name) return;
    this.updateLearner({ skills: [...this.learner().skills, skill] });
    this.skillForm.reset({ name: '', level: 'Intermédiaire' });
  }

  addSuggestedSkill(name: string): void {
    if (this.learner().skills.some(skill => skill.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return;
    this.updateLearner({ skills: [...this.learner().skills, { name, level: 'Intermédiaire' }] });
  }

  updateSkill(index: number, name: string, level: string): void {
    const selectedLevel = this.skillLevels.find(item => item === level);
    const skillName = name.trim();
    if (!skillName || !selectedLevel) return;
    const skills = this.learner().skills.map((skill, i) => i === index ? { name: skillName, level: selectedLevel } : skill);
    this.updateLearner({ skills });
  }

  removeSkill(index: number): void {
    this.updateLearner({ skills: this.learner().skills.filter((_, i) => i !== index) });
  }

  addExperience(): void {
    const value = this.experienceForm.getRawValue();
    if (this.experienceForm.invalid || (!value.current && !value.endDate)) {
      this.experienceForm.markAllAsTouched();
      return;
    }
    const experience: ProfessionalExperience = {
      id: `EXP-${Date.now()}`,
      organization: value.organization.trim(),
      position: value.position.trim(),
      type: value.type,
      startDate: value.startDate,
      endDate: value.current ? '' : value.endDate,
      current: value.current,
      description: value.description.trim(),
      skills: value.skills.split(',').map(skill => skill.trim()).filter(Boolean),
    };
    this.updateLearner({ experiences: [...(this.learner().experiences ?? []), experience] });
    this.experienceForm.reset({ organization: '', position: '', type: 'Stage', startDate: '', endDate: '', current: false, description: '', skills: '' });
  }

  removeExperience(id: string): void {
    this.updateLearner({ experiences: (this.learner().experiences ?? []).filter(item => item.id !== id) });
  }

  addEducation(): void {
    if (this.educationForm.invalid) {
      this.educationForm.markAllAsTouched();
      return;
    }
    const value = this.educationForm.getRawValue();
    const record: EducationRecord = {
      id: `EDU-${Date.now()}`,
      title: value.title.trim(),
      institution: value.institution.trim(),
      year: Number(value.year),
      diploma: value.diploma.trim(),
      certifications: value.certifications.split(',').map(item => item.trim()).filter(Boolean),
    };
    this.updateLearner({ education: [...(this.learner().education ?? []), record] });
    this.educationForm.reset({ title: '', institution: '', year: this.currentYear, diploma: '', certifications: '' });
  }

  removeEducation(id: string): void {
    this.updateLearner({ education: (this.learner().education ?? []).filter(item => item.id !== id) });
  }

  saveAvailability(): void {
    const value = this.availabilityForm.getRawValue();
    if (value.availability === 'Disponible à partir d’une date' && !value.availableFrom) {
      this.availabilityForm.controls.availableFrom.setErrors({ required: true });
      this.availabilityForm.controls.availableFrom.markAsTouched();
      return;
    }
    this.updateLearner({
      availability: value.availability,
      availableFrom: value.availableFrom,
      showAvailability: value.showAvailability,
    });
    this.showSaved();
  }

  private showSaved(): void {
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 2500);
  }
}
