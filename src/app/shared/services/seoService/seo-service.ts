import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

interface SeoConfig {
  title: string;
  description: string;
  path: string;                     // ej. '/invitaciones/papel' ('' para la home)
  schema?: Record<string, unknown>; // datos estructurados de la página
}

interface SeoWatchConfig {
  key: string;                      // ej. 'PAGES.LIVE-ART.META' (con TITLE y DESCRIPTION dentro)
  path: string;
  schema?: Record<string, unknown>; // el título y la descripción se añaden solos
}

@Injectable({ providedIn: 'root' })
export class SeoService {

  // TODO: sustituir por el dominio real
  private readonly siteUrl = 'https://TU-DOMINIO.com';

  private canonicalLink?: HTMLLinkElement;
  private structuredData?: HTMLScriptElement;
  private watchSub?: Subscription;

  constructor(
    private title: Title,
    private meta: Meta,
    private translate: TranslateService,
    @Inject(DOCUMENT) private document: Document
  ) {}

  // Lee título y descripción del JSON y se actualiza al cambiar de idioma
  watch(config: SeoWatchConfig): void {
    this.watchSub?.unsubscribe();

    const titleKey = `${config.key}.TITLE`;
    const descriptionKey = `${config.key}.DESCRIPTION`;

    this.watchSub = this.translate.stream([titleKey, descriptionKey]).subscribe(t => {
      const title = t[titleKey];
      const description = t[descriptionKey];

      this.update({
        title,
        description,
        path: config.path,
        schema: config.schema ? { ...config.schema, name: title, description } : undefined
      });
    });
  }

  update(config: SeoConfig): void {
    const url = `${this.siteUrl}${config.path}`;

    this.title.setTitle(config.title);
    this.meta.updateTag({ name: 'description', content: config.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url', content: url });

    this.setCanonical(url);
    this.setStructuredData(url, config.schema);
  }

  clear(): void {
    this.watchSub?.unsubscribe();
    this.watchSub = undefined;
    this.canonicalLink?.remove();
    this.canonicalLink = undefined;
    this.structuredData?.remove();
    this.structuredData = undefined;
  }

  private setCanonical(url: string): void {
    if (!this.canonicalLink) {
      this.canonicalLink = this.document.createElement('link');
      this.canonicalLink.setAttribute('rel', 'canonical');
      this.document.head.appendChild(this.canonicalLink);
    }
    this.canonicalLink.setAttribute('href', url);
  }

  private setStructuredData(url: string, schema?: Record<string, unknown>): void {
    this.structuredData?.remove();
    this.structuredData = undefined;
    if (!schema) return;

    const data = {
      '@context': 'https://schema.org',
      ...schema,
      url,
      provider: {
        '@type': 'LocalBusiness',
        name: 'Rivilla Art Studio',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Puertollano',
          addressRegion: 'Castilla-La Mancha',
          addressCountry: 'ES'
        }
      }
    };

    this.structuredData = this.document.createElement('script');
    this.structuredData.type = 'application/ld+json';
    this.structuredData.text = JSON.stringify(data);
    this.document.head.appendChild(this.structuredData);
  }
}