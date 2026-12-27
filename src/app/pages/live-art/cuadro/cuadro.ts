import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Breadcrumb } from '../../../shared/components/breadcrumb/breadcrumb';
import { CardBudget } from '../../../shared/components/card-budget/card-budget';
import { Reviews } from '../../../shared/components/reviews/reviews';
import { SERVICIO_ID } from '../../../shared/data/servicios.data';
import { SeoService } from '../../../shared/services/seoService/seo-service';
import { DecoDivider } from '../../../shared/components/deco-divider/deco-divider';

@Component({
  selector: 'app-cuadro',
  imports: [CardBudget, Breadcrumb, TranslateModule, Reviews, DecoDivider],
  templateUrl: './cuadro.html',
  styleUrl: './cuadro.scss'
})
export class Cuadro implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  // Solo el nombre del archivo, dentro de assets/img/service/painting/
  readonly galleryImages = [
    'gallery1.webp',
    'gallery2.webp',
    'gallery3.webp',
    'gallery4.webp',
    'gallery5.webp',
    'gallery6.webp'
  ];
  //resenas 
readonly servicioId = SERVICIO_ID.PAINTING;

  // EDITA estos tamaños con los reales. "key" debe existir en SIZES del JSON
  readonly sizeGroups = [
  {
    key: 'ACRYLIC',
    sizes: [
      { cm: '55 x 40', note: 'A' },
      { cm: '70 x 50', note: 'B' },
      { cm: '80 x 60', note: 'C' },
      { cm: '70 x 100', note: 'D' }
    ]
  },
  {
    key: 'WATERCOLOR',
    sizes: [
      { cm: '30 x 40', note: 'E' },
      { cm: '50 x 70', note: 'F' }
    ]
  }
];

  constructor(
    private elementRef: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
  this.seo.watch({
    key: 'PAGES.LIVE-ART.PAINTING.META',
    path: '/live-art/cuadro',
    schema: {
      '@type': 'Service',
      serviceType: 'Lienzo, pintura, cuadro en directo para bodas y eventos',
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