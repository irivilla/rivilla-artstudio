import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';

import { Button } from '../button/button';

@Component({
    selector: 'app-card-budget',
    imports: [TranslateModule, Button],
    templateUrl: './card-budget.html',
    styleUrl: './card-budget.scss'
})
export class CardBudget {

    constructor(private router: Router) {}

    navigateToContact(): void {
        this.router.navigate(['/contact']);
    }

}