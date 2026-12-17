
import {
    Component,
    Inject,
    OnDestroy,
    OnInit,
    PLATFORM_ID
} from '@angular/core';

import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { interval, Subscription } from 'rxjs';

interface HeroSlide {
    image: string;
    alt: string;
    position: string;
}

@Component({
    selector: 'app-home-hero',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule
    ],
    templateUrl: './home-hero.html',
    styleUrl: './home-hero.scss'
})
export class HomeHero implements OnInit, OnDestroy {

    public currentSlide = 0;

    // Fotografías de portada
    public slides: HeroSlide[] = [
        {
            image: 'assets/img/portada/portada4.webp',
            alt: 'Ilustración artística en directo para bodas y eventos',
            position: 'center center'
        },
        {
            image: 'assets/img/portada/portada1.webp',
            alt: 'Pintura artística realizada en directo',
            position: 'center center'
        },
        {
            image: 'assets/img/portada/portada2.webp',
            alt: 'Experiencia de arte en vivo durante una boda',
            position: 'center center'
        },
        {
            image: 'assets/img/portada/portada3.webp',
            alt: 'Arte personalizado para celebraciones especiales',
            position: 'center center'
        }
    ];

    private autoplaySubscription?: Subscription;
    private isBrowser: boolean;
    private autoplayPaused = false;

    constructor(
        @Inject(PLATFORM_ID) private platformId: object
    ) {
        this.isBrowser = isPlatformBrowser(this.platformId);
    }

    ngOnInit(): void {

        if (!this.isBrowser) {
            return;
        }

        // Respetar la preferencia de movimiento reducido
        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (!prefersReducedMotion) {
            this.autoplaySubscription = interval(7000)
                .subscribe(() => {
                    if (!this.autoplayPaused) {
                        this.nextSlide();
                    }
                });
        }
    }

    nextSlide(): void {
        this.currentSlide =
            (this.currentSlide + 1) % this.slides.length;
    }

    previousSlide(): void {
        this.currentSlide =
            (this.currentSlide - 1 + this.slides.length)
            % this.slides.length;
    }

    goToSlide(index: number): void {
        this.currentSlide = index;
    }

    pauseAutoplay(): void {
        this.autoplayPaused = true;
    }

    resumeAutoplay(): void {
        this.autoplayPaused = false;
    }

    ngOnDestroy(): void {
        this.autoplaySubscription?.unsubscribe();
    }
}
