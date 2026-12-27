import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { Breadcrumb } from '../../../shared/components/breadcrumb/breadcrumb';
import { CardBudget } from '../../../shared/components/card-budget/card-budget';
import { LanguageService } from '../../../shared/services/languageService/language-service';
import { SeoService } from '../../../shared/services/seoService/seo-service';
import { DecoDivider } from '../../../shared/components/deco-divider/deco-divider';
// Activar con las reseñas:
// import { Reviews } from '../../../shared/components/reviews/reviews';
// import { SERVICIO_ID } from '../../../shared/data/servicios.data';

@Component({
  selector: 'app-papel',
  imports: [TranslateModule, RouterLink, Breadcrumb, CardBudget, DecoDivider /*, Reviews */],
  templateUrl: './papel.html',
  styleUrl: './papel.scss'
})
export class Papel implements OnInit, AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;
  private langChangeSub?: Subscription;

  readonly options = ['SIMPLE', 'ENVELOPE', 'MAP', 'DIECUT'];

  // Activar cuando haya fotos (nombres de archivo en assets/img/service/invitations/):
  // readonly galleryImages = ['gallery1.webp', 'gallery2.webp', 'gallery3.webp'];

  // Activar con las reseñas:
  // readonly servicioId = SERVICIO_ID.INVITATIONS;

  constructor(
    private elementRef: ElementRef,
    private languageService: LanguageService,
    private seo: SeoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.defineSeo();
    this.langChangeSub = this.languageService.onLanguageChange().subscribe(() => this.defineSeo());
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
    this.observer?.disconnect();
    this.langChangeSub?.unsubscribe();
    this.seo.clear();
  }

  private defineSeo(): void {
    this.languageService.get([
      'PAGES.INVITATIONS.PAPER.META.TITLE',
      'PAGES.INVITATIONS.PAPER.META.DESCRIPTION'
    ]).subscribe(t => {
      const title = t['PAGES.INVITATIONS.PAPER.META.TITLE'];
      const description = t['PAGES.INVITATIONS.PAPER.META.DESCRIPTION'];

      this.seo.update({
        title,
        description,
        path: '/invitaciones/papel',
        schema: {
          '@type': 'Service',
          name: title,
          description,
          serviceType: 'Invitaciones de boda personalizadas',
          areaServed: { '@type': 'Country', name: 'España' }
        }
      });
    });
  }
}
