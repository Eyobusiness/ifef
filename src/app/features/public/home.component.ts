import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  standalone: true,
  imports: [RouterLink],
  template: `<main id="accueil">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">Plateforme nationale IFEF</span>
          <h1>De la formation<br /><em>à l’emploi</em></h1>
          <p class="slogan">« Avec MAKHER, employer une femme, c’est construire une vie. »</p>
          <p class="description">
            MAKHER valorise les compétences des femmes formées par l’IFEF et facilite leur rencontre
            avec les entreprises, les opportunités professionnelles et les partenaires de
            l’insertion.
          </p>
          <div class="actions">
            <a routerLink="/talents" class="btn btn-primary">Découvrir les talents</a
            ><a routerLink="/inscription" class="btn btn-secondary">Créer mon compte</a
            ><a routerLink="/entreprise/inscription" class="btn btn-outline">Recruter avec MAKHER</a>
          </div>
        </div>
        <div
          class="hero-image"
          role="img"
          aria-label="Femmes africaines en situation professionnelle"
        >
          <div class="image-badge"><strong>IFEF</strong><span>Formation & insertion</span></div>
        </div>
      </div>
    </section>
    <section class="container section intro" id="apropos">
      <div>
        <span class="eyebrow">Présentation de MAKHER</span>
        <h2>Un accompagnement visible, humain et durable</h2>
      </div>
      <p>
        MAKHER relie les parcours de formation aux besoins réels des entreprises. Les femmes peuvent
        valoriser leurs réalisations, suivre leur insertion et accéder à des opportunités encadrées
        par l’IFEF.
      </p>
    </section>
    <section class="container section">
      <span class="eyebrow">Spécialités disponibles</span>
      <h2>Deux métiers, de nombreux talents</h2>
      <div class="specialties">
        <article>
          <span>01</span>
          <h3>Couture</h3>
          <p>Confection, stylisme, broderie et textile.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Pâtisserie</h3>
          <p>Créations artisanales, vente et production.</p>
        </article>
      </div>
    </section>
    <section class="container section talent-preview">
      <div class="section-head">
        <div>
          <span class="eyebrow">Découvrir les talents</span>
          <h2>Des profils qualifiés et vérifiés</h2>
        </div>
        <a routerLink="/talents" class="text-link">Voir tous les talents →</a>
      </div>
      <div class="preview-grid">
        <article>
          <div class="portrait portrait-one"></div>
          <span class="badge">Couture</span>
          <h3>Aïcha Koné</h3>
          <p>Institut IFEF Yopougon</p>
        </article>
        <article>
          <div class="portrait portrait-two"></div>
          <span class="badge">Pâtisserie</span>
          <h3>Mariam Traoré</h3>
          <p>Centre de Cocody</p>
        </article>
        <article>
          <div class="portrait portrait-three"></div>
          <span class="badge">Couture</span>
          <h3>Fatou Bamba</h3>
          <p>Centre de Treichville</p>
        </article>
      </div>
    </section>
    <section class="container section" id="opportunites">
      <div class="section-head">
        <div>
          <span class="eyebrow">Opportunités professionnelles</span>
          <h2>Prêtez attention aux prochains parcours</h2>
        </div>
      </div>
      <div class="opportunity-grid">
        <article>
          <span class="badge">Couture · CDI</span>
          <h3>Assistante couturière</h3>
          <p>Atelier N’kémé · Abidjan</p>
          <a routerLink="/connexion" class="text-link">Voir l’offre →</a>
        </article>
        <article>
          <span class="badge">Pâtisserie · CDI</span>
          <h3>Aide pâtissière</h3>
          <p>Maison Dulcé · Abidjan</p>
          <a routerLink="/connexion" class="text-link">Voir l’offre →</a>
        </article>
        <article>
          <span class="badge">Couture · CDD</span>
          <h3>Opératrice textile</h3>
          <p>Textile Plus · Daloa</p>
          <a routerLink="/connexion" class="text-link">Voir l’offre →</a>
        </article>
      </div>
    </section>
    <section class="container section steps">
      <span class="eyebrow">Comment fonctionne MAKHER</span>
      <h2>Une mise en relation encadrée et transparente</h2>
      <div class="step-grid">
        <article>
          <b>1</b>
          <h3>Créer son profil</h3>
          <p>La candidate présente ses compétences et ses réalisations.</p>
        </article>
        <article>
          <b>2</b>
          <h3>Exprimer son accord</h3>
          <p>Le profil reste privé jusqu’au consentement de la candidate.</p>
        </article>
        <article>
          <b>3</b>
          <h3>Organiser l’insertion</h3>
          <p>L’IFEF accompagne les candidatures, entretiens et résultats.</p>
        </article>
      </div>
    </section>
    <section class="container section partners" id="partenaires">
      <span class="eyebrow">Nos partenaires</span>
      <h2>Nos partenaires</h2>
      <p class="partner-subtitle">
        Ensemble, construisons des opportunités durables pour les femmes.
      </p>
      <div class="partner-grid">
        <article><strong>IFEF</strong><span>Institutionnel</span></article>
        <article><strong>CMCI</strong><span>Accompagnement</span></article>
        <article><strong>PARTENAIRE</strong><span>Entreprise</span></article>
        <article><strong>RESEAU</strong><span>Association</span></article>
      </div>
    </section>
    <section class="stats">
      <div class="container stat-grid">
        <div><strong>15</strong><span>Femmes suivies</span></div>
        <div><strong>8</strong><span>Offres publiées</span></div>
        <div><strong>5</strong><span>Entreprises</span></div>
        <div><strong>4</strong><span>Établissements</span></div>
      </div>
    </section>
    <section class="container cta">
      <div>
        <span class="eyebrow">Rejoindre MAKHER</span>
        <h2>Transformons les compétences en opportunités</h2>
      </div>
      <div class="actions">
        <a routerLink="/inscription" class="btn btn-primary">Créer mon compte</a
        ><a routerLink="/connexion" class="btn btn-secondary">Se connecter</a>
      </div>
    </section>
  </main>`,
  styles: [],
})
export class HomeComponent {}
