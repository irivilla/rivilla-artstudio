
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

export interface ServiciosDestacadosCard {
    id: string;
    titleKey: string;
    descriptionKey: string;
    imageSrc: string;
    route: string;
}

@Component({
    selector: 'app-servicios-destacados',
    imports: [RouterLink, TranslateModule],
    templateUrl: './servicios-destacados.html',
    styleUrl: './servicios-destacados.scss'
})
export class ServiciosDestacados {

    

    // Catálogo de servicios
    // Para añadir nuevos servicios solamente habrá que añadir
    // otro objeto a este array.

    @Input() cards: ServiciosDestacadosCard[] = [

        {
            id: 'illustrations',
          titleKey: 'PAGES.LIVE-ART.ILLUSTRATIONS.TITLE',
          descriptionKey: 'PAGES.LIVE-ART.ILLUSTRATIONS.SUBTITLE',
            imageSrc: '../../../../assets/img/service/illustration/card_destacados.webp',
            route: '/live-art/ilustracion'
        },

        {
            id: 'painting',
            titleKey: 'PAGES.LIVE-ART.PAINTING.TITLE',
            descriptionKey: 'PAGES.LIVE-ART.PAINTING.SUBTITLE',
            imageSrc: '../../../../assets/img/service/painting/card_destacados.webp',
            route: '/live-art/cuadro'
        },

        {
            id: 'invitations',
        titleKey: 'PAGES.INVITATIONS.PAPER.TITLE',
            descriptionKey: 'PAGES.INVITATIONS.PAPER.SUBTITLE',
            imageSrc: '../../../../assets/img/service/invitationPaper/card_destacados.webp',
            route: '/invitaciones/papel'
        }

    ];

}
