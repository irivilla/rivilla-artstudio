import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { FormPresupuesto } from '../../../shared/components/form-presupuesto/form-presupuesto';
import { Breadcrumb } from '../../../shared/components/breadcrumb/breadcrumb';
import { CardBudget } from '../../../shared/components/card-budget/card-budget';
import { SeoService } from '../../../shared/services/seoService/seo-service';
import { DecoDivider } from '../../../shared/components/deco-divider/deco-divider';

@Component({
  selector: 'app-silhouettes',
  imports: [FormPresupuesto, Breadcrumb, CardBudget, TranslateModule, DecoDivider],
  templateUrl: './silhouettes.html',
  styleUrl: './silhouettes.scss'
})
export class Silhouettes implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  // Activar cuando haya fotos:
  // readonly galleryImages = ['gallery1.webp', 'gallery2.webp', 'gallery3.webp'];

  constructor(
    private elementRef: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
  this.seo.watch({
    key: 'PAGES.LIVE-ART.SILHOUETTES.META',
    path: '/live-art/silhouettes',
    schema: {
      '@type': 'Service',
      serviceType: 'Siluetas victorianas en vivo para bodas y eventos',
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