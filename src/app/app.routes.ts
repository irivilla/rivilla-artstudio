import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Encargos } from './pages/encargos/encargos';
import { Invitaciones } from './pages/invitaciones/invitaciones';
import { LiveArt } from './pages/live-art/live-art';
import { Conocenos } from './pages/comun/conocenos/conocenos';
import { PoliticaCookies } from './pages/comun/politica-cookies/politica-cookies';
import { PoliticaPrivacidad } from './pages/comun/politica-privacidad/politica-privacidad';
import { PreguntasFrecuentes } from './pages/comun/preguntas-frecuentes/preguntas-frecuentes';
import { Papel } from './pages/invitaciones/papel/papel';
import { Papeleria } from './pages/papeleria/papeleria';
import { Contacto } from './pages/comun/contacto/contacto';
import { Error} from './pages/comun/error/error';
import { Events } from './pages/events/events';

export const routes: Routes = [

    { path: 'home', component: Home },
    { path: 'live-art', component: LiveArt},
    { path: 'live-art/ilustracion',
        loadComponent: () => import('./pages/live-art/ilustracion/ilustracion').then(m => m.Ilustracion)
    },
    { path: 'live-art/cuadro',
        loadComponent: () => import('./pages/live-art/cuadro/cuadro').then(m => m.Cuadro)
    },
    { path: 'live-art/cuadro',
        loadComponent: () => import('./pages/live-art/cuadro/cuadro').then(m => m.Cuadro)
    },
    { path: 'live-art/silhouettes',
        loadComponent: () => import('./pages/live-art/silhouettes/silhouettes').then(m => m.Silhouettes)
    },
    /* { path: 'papeleria', component: Papeleria}, */
    { path: 'papeleria', component: Error },
    /* { path: 'papeleria/minuta',
        loadComponent: () => import('./pages/papeleria/minuta/minuta').then(m => m.Minuta)
    }, */
   
    /* { path: 'papeleria/seating-plan',
        loadComponent: () => import('./pages/papeleria/seating-plan/seating-plan').then(m => m.SeatingPlan)
    }, */
    /* { path: 'invitaciones', component: Invitaciones }, */
    { path: 'invitaciones', component: Error }, 

   /*  { path: 'invitaciones/papel',
        loadComponent: () => import('./pages/invitaciones/papel/papel').then(m => m.Papel)
    },
    { path: 'invitaciones/web',
        loadComponent: () => import('./pages/invitaciones/web/web').then(m => m.Web)
    }, */
    /* { path: 'encargos', component: Encargos }, */
    { path: 'encargos', component: Error },
    /* { path: 'eventos', component: Events }, */
    { path: 'about', component: Conocenos },
    { path: 'contact', component: Contacto },
    { path: 'politica-cookies', component: PoliticaCookies },
    { path: 'politica-privacidad', component: PoliticaPrivacidad },
    { path: 'preguntas-frecuentes', component: PreguntasFrecuentes },
    //ruta por defecto
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    //pagina por defecto de error
    { path: '**', component: Error }
    
];
