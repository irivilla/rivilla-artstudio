import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule, LangChangeEvent} from '@ngx-translate/core';
import {Subscription} from 'rxjs';
import { CardService } from "../../shared/components/card-service/card-service";
import {LanguageService} from '../../shared/services/languageService/language-service';
import { Breadcrumb } from '../../shared/components/breadcrumb/breadcrumb';
import { SeoService } from '../../shared/services/seoService/seo-service';
import { DecoDivider } from '../../shared/components/deco-divider/deco-divider';

@Component({
  selector: 'app-live-art',
  imports: [CommonModule, TranslateModule, CardService, Breadcrumb, DecoDivider],
  templateUrl: './live-art.html',
  styleUrl: './live-art.scss'
})
export class LiveArt implements OnInit{

  constructor(private languageService: LanguageService, private seo: SeoService) {}


  private langChangeSub!: Subscription;
    cards: { title: string, subtitle: string, image: string, route:string }[] = [];

readonly guide = ['ILLUSTRATIONS', 'PAINTING', 'SILHOUETTES'];


ngOnInit(): void {
  this.seo.watch({
  key: 'PAGES.LIVE-ART.META',
  path: '/live-art',
  schema: { '@type': 'CollectionPage' }
});
    
      this.defineCards();
      this.lenguageCards();
  }

  ngOnDestroy(): void {
    this.seo.clear();
    if (this.langChangeSub) {
      this.langChangeSub.unsubscribe();
    }
  }

  lenguageCards(){
  this.langChangeSub = this.languageService.onLanguageChange().subscribe(() => {
      this.defineCards();
    });
  }



 
   defineCards() : void { 
this.languageService.get([
      'PAGES.LIVE-ART.ILLUSTRATIONS.TITLE',
      'PAGES.LIVE-ART.ILLUSTRATIONS.SUBTITLE',
      'PAGES.LIVE-ART.PAINTING.TITLE',
      'PAGES.LIVE-ART.PAINTING.SUBTITLE',
      'PAGES.LIVE-ART.SILHOUETTES.TITLE',
      'PAGES.LIVE-ART.SILHOUETTES.SUBTITLE',
    ]).subscribe(translations => {
      this.cards = [
        { title: translations['PAGES.LIVE-ART.ILLUSTRATIONS.TITLE'],
           subtitle: translations['PAGES.LIVE-ART.ILLUSTRATIONS.SUBTITLE'], 
           image: '../../../assets/img/service/illustration/live_art_banner.webp', 
           route: '/live-art/ilustracion' },
        { title: translations['PAGES.LIVE-ART.PAINTING.TITLE'],
           subtitle: translations['PAGES.LIVE-ART.PAINTING.SUBTITLE'], 
           image: '../../../assets/img/service/painting/cuadro_banner.webp', 
           route: '/live-art/cuadro' },
        { title: translations['PAGES.LIVE-ART.SILHOUETTES.TITLE'],
           subtitle: translations['PAGES.LIVE-ART.SILHOUETTES.SUBTITLE'], 
           image: '../../../assets/img/service/silhouettes/silhouet_banner.webp', 
           route: '/live-art/silhouettes' }

    ];
    });
  }
}