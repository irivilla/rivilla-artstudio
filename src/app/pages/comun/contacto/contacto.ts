import { Component } from '@angular/core';
import { FormPresupuesto } from '../../../shared/components/form-presupuesto/form-presupuesto';
import { Breadcrumb } from '../../../shared/components/breadcrumb/breadcrumb';
import { TranslateModule } from '@ngx-translate/core';
import { ServiciosDestacados } from '../../../shared/components/servicios-destacados/servicios-destacados';
import { DecoDivider } from '../../../shared/components/deco-divider/deco-divider';
@Component({
  selector: 'app-contacto',
  imports: [FormPresupuesto, Breadcrumb, TranslateModule, ServiciosDestacados, DecoDivider ],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss'
})
export class Contacto {

}
