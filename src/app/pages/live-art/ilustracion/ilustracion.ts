import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser, CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import { LanguageService } from '../../../shared/services/languageService/language-service';
import { Breadcrumb } from '../../../shared/components/breadcrumb/breadcrumb';
import { CardBudget } from '../../../shared/components/card-budget/card-budget';
import { Reviews } from '../../../shared/components/reviews/reviews';
import { SERVICIO_ID } from '../../../shared/data/servicios.data';
import { SeoService } from '../../../shared/services/seoService/seo-service';
import { DecoDivider } from '../../../shared/components/deco-divider/deco-divider';

@Component({
  selector: 'app-ilustracion',
  imports: [CommonModule, TranslateModule,  Breadcrumb, CardBudget, Reviews, DecoDivider],
  templateUrl: './ilustracion.html',
  styleUrl: './ilustracion.scss'
})
export class Ilustracion implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  readonly galleryImages = [
  'gallery1.webp',
  'gallery2.webp',
  'gallery3.webp',
  'gallery4.webp',
  'gallery5.webp',
  'gallery6.webp'
];
//resenas 
readonly servicioId = SERVICIO_ID.ILLUSTRATIONS;

  constructor(
    private languageService: LanguageService,
    private elementRef: ElementRef,
    private seo: SeoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  get selectedLang(): string {
    return this.languageService.getCurrentLanguage();
  }

  ngOnInit(): void {
  this.seo.watch({
    key: 'PAGES.LIVE-ART.ILLUSTRATIONS.META',
    path: '/live-art/ilustracion',
    schema: {
      '@type': 'Service',
      serviceType: 'Ilustración invitados en vivo para bodas y eventos',
      areaServed: { '@type': 'Country', name: 'España' }
    }
  });
}

  ngAfterViewInit(): void {
  if (!isPlatformBrowser(this.platformId)) return;

  const images = this.elementRef.nativeElement.querySelectorAll('.image-reveal');

  this.observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        this.observer?.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -20% 0px'
  });

  images.forEach((image: Element) => this.observer?.observe(image));
}

  ngOnDestroy(): void {
    this.seo.clear();
    this.observer?.disconnect();
  }
}