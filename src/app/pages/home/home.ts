import { CommonModule } from '@angular/common';
import {Component,  OnInit} from '@angular/core';
import {TranslateModule} from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { Reviews } from "../../shared/components/reviews/reviews";
import { Accordion } from "../../shared/components/accordion/accordion";
import {LanguageService} from '../../shared/services/languageService/language-service';
import { CardBudget } from '../../shared/components/card-budget/card-budget';
import { Conocenos } from '../comun/conocenos/conocenos';
import { HomeHero } from '../../shared/components/home-hero/home-hero';
import { DecoDivider } from '../../shared/components/deco-divider/deco-divider';
import { ServiciosDestacados } from '../../shared/components/servicios-destacados/servicios-destacados';


@Component({
  selector: 'app-home',
  imports: [CommonModule, TranslateModule, Reviews, Accordion, CardBudget, Conocenos, HomeHero,DecoDivider, ServiciosDestacados],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

  cards: { title: string, image: string, route:string }[] = [];
  private langChangeSub!: Subscription;
  private observer?: IntersectionObserver;



constructor(private languageService: LanguageService) {}

get selectedLang(): string {
  return this.languageService.getCurrentLanguage();
}
  ngOnInit(): void {
    
    
  }
   ngOnDestroy(): void {

    if (this.langChangeSub) {
      this.langChangeSub.unsubscribe();
    }
  }

 

 



}

