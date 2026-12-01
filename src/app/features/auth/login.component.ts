import { Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, LEARNER_DEMO_PASSWORD, Role } from '../../core/services/auth.service';
import { StoreService } from '../../core/services/store.service';

interface LoginSlide {
  title: string;
  description: string;
  image: string;
  cropLeft?: boolean;
}

@Component({
  imports: [NgOptimizedImage, ReactiveFormsModule, RouterLink],
  template: `
    <main class="auth-shell">
      <section class="visual" aria-label="Les formations MAKHER">
        <div class="carousel" role="region" aria-label="Photographies des formations" aria-roledescription="carrousel">
          @for (slide of slides; track slide.title; let index = $index) {
            <div class="slide" role="img" [attr.aria-label]="slide.title" [class.active]="activeSlide() === index" [class.pastry]="slide.cropLeft" [style.background-image]="'url(' + slide.image + ')'" [attr.aria-hidden]="activeSlide() !== index"></div>
          }
          <div class="visual-shade"></div>
          <div class="visual-copy" aria-live="polite">
            <span class="eyebrow">Se former, entreprendre, réussir</span>
            <h2>{{ slides[activeSlide()].title }}</h2>
            <p>{{ slides[activeSlide()].description }}</p>
          </div>
          <button class="carousel-arrow previous" type="button" aria-label="Photographie précédente" (click)="previousSlide()">‹</button>
          <button class="carousel-arrow next" type="button" aria-label="Photographie suivante" (click)="nextSlide()">›</button>
          <div class="pagination" role="group" aria-label="Choisir une photographie">
            @for (slide of slides; track slide.title; let index = $index) {
              <button type="button" [class.selected]="activeSlide() === index" [attr.aria-label]="'Afficher : ' + slide.title" [attr.aria-current]="activeSlide() === index ? 'true' : null" (click)="activeSlide.set(index)"></button>
            }
          </div>
        </div>
      </section>

      <section class="form-panel">
        <div class="form-card card">
          <a routerLink="/" class="brand" aria-label="Retour à l’accueil">
            <img class="official-logo" ngSrc="/icons/Logo MakHer.png" width="192" height="64" alt="Logo MAKHER">
          </a>
          <span class="eyebrow">Espace apprenante</span>
          <h1>Connexion apprenante</h1>
          <p class="intro">Connectez-vous avec votre matricule IFEF et le mot de passe de démonstration.</p>

          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="field">
              <label for="learner-matricule">Matricule IFEF</label>
              <input id="learner-matricule" formControlName="matricule" autocomplete="username" placeholder="Ex. IFEF-2026-0001" (input)="clearError()">
              @if (form.controls.matricule.touched && form.controls.matricule.hasError('required')) {
                <small class="field-error" role="alert">Matricule obligatoire.</small>
              }
            </div>

            <div class="field">
              <label for="learner-password">Mot de passe</label>
              <div class="password-field">
                <input id="learner-password" formControlName="password" [type]="showPassword() ? 'text' : 'password'" autocomplete="current-password" (input)="clearError()">
                <button class="password-toggle" type="button" [attr.aria-label]="showPassword() ? 'Masquer le mot de passe' : 'Afficher le mot de passe'" (click)="showPassword.update(value => !value)">
                  {{ showPassword() ? 'Masquer' : 'Afficher' }}
                </button>
              </div>
              @if (form.controls.password.touched && form.controls.password.hasError('required')) {
                <small class="field-error" role="alert">Mot de passe obligatoire.</small>
              }
            </div>

            @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
            <button class="btn btn-primary submit" type="submit" [disabled]="form.invalid || loading()">
              {{ loading() ? 'Connexion…' : 'Se connecter' }}
            </button>
          </form>

          <div class="demo">
            <strong>Compte apprenante de démonstration</strong>
            <p>Matricule : <code>{{ demoMatricule() }}</code></p>
            <p>Mot de passe : <code>{{ demoPassword }}</code></p>
            <button class="btn btn-secondary" type="button" (click)="fillDemoLearner()">Utiliser ce compte</button>
          </div>

          <details class="other-spaces">
            <summary>Autres espaces de démonstration</summary>
            <button type="button" class="admin-demo" (click)="fillAdmin()">Préremplir le compte administrateur</button>
            <a routerLink="/entreprise/connexion">Connexion entreprise</a>
            <small>Le compte administrateur conserve sa connexion par e-mail.</small>
          </details>

          <a routerLink="/" class="home-link">← Retour à l’accueil</a>
        </div>
      </section>
    </main>
  `,
  styles: [`
    :host{display:block;min-height:100dvh}
    .auth-shell{min-height:100dvh;display:grid;grid-template-columns:minmax(0,1.08fr) minmax(420px,.92fr);background:#fff}
    .visual{position:relative;min-width:0;min-height:100dvh;overflow:hidden;background:var(--primary-dark)}
    .carousel,.slide,.visual-shade{position:absolute;inset:0}
    .slide{background-size:cover;background-position:center;opacity:0;transform:scale(1.025);transition:opacity 550ms ease,transform 1200ms ease}
    .slide.active{opacity:1;transform:scale(1)}
    .slide.pastry{background-size:200% 100%;background-position:left center}
    .visual-shade{background:linear-gradient(180deg,rgba(30,8,47,.08) 20%,rgba(30,8,47,.82) 100%)}
    .visual-copy{position:absolute;left:clamp(24px,6vw,80px);right:72px;bottom:clamp(64px,11vh,110px);color:#fff}
    .visual-copy h2{max-width:620px;margin:12px 0;font:800 clamp(2.2rem,4vw,4.2rem)/1.05 'Manrope',sans-serif}
    .visual-copy p{max-width:540px;font-size:1.05rem;line-height:1.7;color:rgba(255,255,255,.92)}
    .carousel-arrow{position:absolute;top:50%;z-index:2;display:grid;place-items:center;width:46px;height:46px;border:1px solid rgba(255,255,255,.6);border-radius:50%;background:rgba(35,12,49,.35);color:white;font-size:2rem;line-height:1;transform:translateY(-50%);cursor:pointer}
    .carousel-arrow.previous{left:18px}.carousel-arrow.next{right:18px}
    .pagination{position:absolute;z-index:2;left:clamp(24px,6vw,80px);bottom:28px;display:flex;gap:9px}
    .pagination button{width:11px;height:11px;padding:0;border:1px solid #fff;border-radius:50%;background:transparent;cursor:pointer}
    .pagination button.selected{width:30px;border-radius:999px;background:var(--beige);border-color:var(--beige)}
    .form-panel{display:grid;place-items:center;min-width:0;padding:32px}
    .form-card{width:min(440px,100%);padding:clamp(22px,3vw,36px);box-shadow:0 16px 46px rgba(57,0,95,.09)}
    .brand{display:inline-block;margin-bottom:32px}
    .brand img{width:auto;height:48px;max-width:190px;object-fit:contain;object-position:left center}
    .form-card h1{margin:8px 0;font:800 clamp(1.8rem,3vw,2.25rem)/1.15 'Manrope',sans-serif;color:var(--primary-dark)}
    .intro{margin:0;color:var(--muted);line-height:1.6}
    form{display:grid;gap:18px;margin-top:24px}
    .field{display:grid;gap:7px;min-width:0}
    .field label{font-weight:700;font-size:.92rem}
    .field input{width:100%;min-width:0;min-height:48px;border:1px solid var(--line);border-radius:10px;padding:11px 12px;color:var(--ink);background:#fff}
    .field input:focus{outline:3px solid rgba(217,196,154,.5);border-color:var(--primary)}
    .password-field{display:flex;min-width:0}
    .password-field input{border-radius:10px 0 0 10px}
    .password-toggle{flex:none;min-width:82px;min-height:48px;border:1px solid var(--line);border-left:0;border-radius:0 10px 10px 0;background:var(--bg);color:var(--primary);font-weight:700;cursor:pointer}
    .field-error,.error{color:var(--danger);font-weight:700}
    .error{margin:0;padding:10px 12px;border-radius:8px;background:#fff0f1}
    .submit{width:100%;min-height:50px;margin-top:2px}
    .submit:disabled{opacity:.55;cursor:not-allowed}
    .demo{display:grid;gap:7px;margin-top:22px;padding:16px;border:1px solid var(--line);border-radius:12px;background:#fbfafc}
    .demo p{margin:0;color:var(--muted);font-size:.9rem}
    .demo code{color:var(--primary-dark);font-weight:700}
    .demo .btn{width:100%;margin-top:5px}
    .other-spaces{margin-top:16px;color:var(--muted);font-size:.9rem}
    .other-spaces summary{cursor:pointer;font-weight:700}
    .other-spaces a,.admin-demo{display:block;margin-top:10px;color:var(--primary);font-weight:700}
    .admin-demo{border:0;background:transparent;padding:0;text-align:left;cursor:pointer}
    .other-spaces small{display:block;margin-top:8px}
    .home-link{display:inline-block;margin-top:20px;color:var(--primary);font-weight:700;text-decoration:none}
    @media(max-width:800px){.auth-shell{grid-template-columns:1fr}.visual{display:none}.form-panel{min-height:100dvh;padding:20px}}
    @media(max-width:420px){.form-panel{padding:12px}.form-card{padding:20px}.brand{margin-bottom:24px}.demo{padding:13px}}
    @media(prefers-reduced-motion:reduce){.slide{transition:none}}
  `],
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly store = inject(StoreService);
  private readonly router = inject(Router);

  readonly form = this.fb.nonNullable.group({
    matricule: ['', Validators.required],
    password: ['', Validators.required],
  });
  readonly error = signal('');
  readonly loading = signal(false);
  readonly showPassword = signal(false);
  readonly activeSlide = signal(0);
  readonly slides: LoginSlide[] = [
    {
      title: 'Les talents prennent forme.',
      description: 'La couture transforme les idées, le geste et la créativité en pièces uniques.',
      image: '/images/atelier.png',
    },
    {
      title: 'Le savoir-faire se partage.',
      description: 'En pâtisserie, chaque création révèle la précision et la passion des apprenantes.',
      image: '/images/baniere1.png',
      cropLeft: true,
    },
  ];
  readonly demoPassword = LEARNER_DEMO_PASSWORD;

  demoMatricule(): string {
    return this.store.learners()[0]?.matricule ?? 'Matricule IFEF existant';
  }

  clearError(): void {
    this.error.set('');
  }

  previousSlide(): void {
    this.activeSlide.update(index => (index + this.slides.length - 1) % this.slides.length);
  }

  nextSlide(): void {
    this.activeSlide.update(index => (index + 1) % this.slides.length);
  }

  fillDemoLearner(): void {
    const learner = this.store.learners()[0];
    if (!learner) return;
    this.form.setValue({ matricule: learner.matricule, password: this.demoPassword });
    this.error.set('');
  }

  fillAdmin(): void {
    this.form.setValue({ matricule: 'admin@femmeplus.demo', password: this.demoPassword });
    this.error.set('');
  }

  async submit(): Promise<void> {
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const { matricule, password } = this.form.getRawValue();
    if (matricule.trim().includes('@')) {
      const role = this.auth.login(matricule.trim(), password);
      if (!role) {
        this.error.set('Identifiant ou mot de passe incorrect.');
        this.loading.set(false);
        return;
      }
      await this.router.navigateByUrl(this.destinationFor(role));
      this.loading.set(false);
      return;
    }

    const result = this.auth.loginLearnerByMatricule(matricule, password);
    if (!result.ok) {
      this.error.set(result.reason === 'not-found' ? 'Matricule introuvable.' : 'Mot de passe incorrect.');
      this.loading.set(false);
      return;
    }

    await this.router.navigateByUrl('/espace/dashboard');
    this.loading.set(false);
  }

  private destinationFor(role: Role): string {
    if (role === 'admin') return '/admin/dashboard';
    if (role === 'company') return '/entreprise/dashboard';
    return '/espace/dashboard';
  }
}
