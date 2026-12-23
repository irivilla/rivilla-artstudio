
import {
    Component,
    HostListener,
    OnInit,
    OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { LanguageService } from '../../shared/services/languageService/language-service';
import { filter, Subscription } from 'rxjs';

@Component({
    selector: 'app-header',
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule
    ],
    templateUrl: './header.html',
    styleUrl: './header.scss'
})
export class Header implements OnInit, OnDestroy {

    public scrolled = false;
    public isHome = false;

    // Estado del menú móvil
    public menuOpen = false;
    public liveArtOpen = false;
    public invitationsOpen = false;

    private routerSubscription?: Subscription;

    constructor(
        private router: Router,
        private languageService: LanguageService
    ) {}

    ngOnInit(): void {
        this.updateHomeState();
        this.onWindowScroll();

        this.routerSubscription = this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(() => {
                this.updateHomeState();
                this.onWindowScroll();
                this.closeMenu();
            });
    }

    get selectedLang(): string {
        return this.languageService.getCurrentLanguage();
    }

    private updateHomeState(): void {
        const currentUrl = this.router.url.split('?')[0].split('#')[0];

        this.isHome = currentUrl === '/' || currentUrl === '/home';
    }

    // Detectar scroll
    @HostListener('window:scroll', [])
    onWindowScroll(): void {
        this.scrolled = window.scrollY > 50;
    }

    // Abrir y cerrar el menú
    toggleMenu(): void {
        this.menuOpen = !this.menuOpen;

        if (!this.menuOpen) {
            this.liveArtOpen = false;
        }
    }

    // Cerrar el menú
    closeMenu(): void {
        this.menuOpen = false;
        this.liveArtOpen = false;
        this.invitationsOpen = false;
    }

    // Abrir y cerrar el submenú Live Art
    toggleLiveArt(): void {
        this.liveArtOpen = !this.liveArtOpen;
    }
 // Abrir y cerrar el submenú Invitaciones
    toggleInvitations(): void {
  this.invitationsOpen = !this.invitationsOpen;
}

    // Cerrar el menú al pulsar Escape
    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.closeMenu();
    }

    ngOnDestroy(): void {
        this.routerSubscription?.unsubscribe();
    }
}
