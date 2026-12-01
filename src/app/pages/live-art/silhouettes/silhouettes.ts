import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { FormPresupuesto } from '../../../shared/components/form-presupuesto/form-presupuesto';
import { Breadcrumb } from '../../../shared/components/breadcrumb/breadcrumb';
import { CardBudget } from '../../../shared/components/card-budget/card-budget';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-silhouettes',
  imports: [FormPresupuesto, Breadcrumb, CardBudget, TranslateModule],
  templateUrl: './silhouettes.html',
  styleUrl: './silhouettes.scss'
})
export class Silhouettes implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  constructor(
    private elementRef: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    if (window.matchMedia('(max-width: 991.98px)').matches) {

      const images = this.elementRef.nativeElement.querySelectorAll('.image-reveal');

      this.observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });

      }, {
        threshold: 0.15
      });

      images.forEach((image: Element) => {
        this.observer?.observe(image);
      });
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}