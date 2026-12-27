import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { CardService } from '../../shared/components/card-service/card-service';
import { Breadcrumb } from '../../shared/components/breadcrumb/breadcrumb';
import { LanguageService } from '../../shared/services/languageService/language-service';
import { DecoDivider } from '../../shared/components/deco-divider/deco-divider';

// TODO: sustituir por el dominio real (idealmente en environment.ts)
const SITE_URL = 'https://TU-DOMINIO.com';

@Component({
  selector: 'app-invitaciones',
  imports: [TranslateModule, CardService, Breadcrumb, DecoDivider],
  templateUrl: './invitaciones.html',
  styleUrl: './invitaciones.scss'
})
export class Invitaciones implements OnInit, OnDestroy {

  private langChangeSub!: Subscription;
  private canonicalLink?: HTMLLinkElement;
  private structuredData?: HTMLScriptElement;

  cards: { title: string, subtitle: string, image: string, route: string }[] = [];
  readonly guide = ['PAPER', 'DIGITAL'];

  constructor(
    private languageService: LanguageService,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    this.defineCards();
    this.lenguageCards();
  }

  ngOnDestroy(): void {
    this.langChangeSub?.unsubscribe();
    // Evitamos que el canonical y los datos estructurados pasen a otras páginas
    this.canonicalLink?.remove();
    this.structuredData?.remove();
  }

  lenguageCards(): void {
    this.langChangeSub = this.languageService.onLanguageChange().subscribe(() => {
      this.defineCards();
    });
  }

  defineCards(): void {
    this.languageService.get([
      'PAGES.INVITATIONS.PAPER.TITLE',
      'PAGES.INVITATIONS.PAPER.SUBTITLE',
      'PAGES.INVITATIONS.DIGITAL.TITLE',
      'PAGES.INVITATIONS.DIGITAL.SUBTITLE',
      'PAGES.INVITATIONS.META.TITLE',
      'PAGES.INVITATIONS.META.DESCRIPTION',
    ]).subscribe(translations => {
      // TODO: sustituir por banners apaisados, como los de Live Art
      this.cards = [
        { title: translations['PAGES.INVITATIONS.PAPER.TITLE'],
          subtitle: translations['PAGES.INVITATIONS.PAPER.SUBTITLE'],
          image: '../../../assets/img/service/invitationPaper/papel_banner.webp',
          route: '/invitaciones/papel' },
        { title: translations['PAGES.INVITATIONS.DIGITAL.TITLE'],
          subtitle: translations['PAGES.INVITATIONS.DIGITAL.SUBTITLE'],
          image: '../../../assets/img/service/invitationWeb/web_banner.webp',
          route: '/invitaciones/web' },
      ];

      this.defineSeo(
        translations['PAGES.INVITATIONS.META.TITLE'],
        translations['PAGES.INVITATIONS.META.DESCRIPTION']
      );
    });
  }

  private defineSeo(title: string, description: string): void {
    const url = `${SITE_URL}/invitaciones`;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });

    this.setCanonical(url);
    this.setStructuredData(title, description, url);
  }

  private setCanonical(url: string): void {
    if (!this.canonicalLink) {
      this.canonicalLink = this.document.createElement('link');
      this.canonicalLink.setAttribute('rel', 'canonical');
      this.document.head.appendChild(this.canonicalLink);
    }
    this.canonicalLink.setAttribute('href', url);
  }

  private setStructuredData(name: string, description: string, url: string): void {
    this.structuredData?.remove();

    const data = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name,
      description,
      url,
      provider: {
        '@type': 'LocalBusiness',
        name: 'Rivilla Art Studio',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Puertollano',
          addressRegion: 'Castilla-La Mancha',
          addressCountry: 'ES'
        },
        areaServed: { '@type': 'Country', name: 'España' }
      },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: this.cards.map((card, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: card.title,
          url: `${SITE_URL}${card.route}`
        }))
      }
    };

    this.structuredData = this.document.createElement('script');
    this.structuredData.type = 'application/ld+json';
    this.structuredData.text = JSON.stringify(data);
    this.document.head.appendChild(this.structuredData);
  }
}