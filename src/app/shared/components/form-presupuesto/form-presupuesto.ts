
import { CommonModule } from '@angular/common';
import {
    Component,
    DestroyRef,
    Inject,
    Input,
    OnInit,
    PLATFORM_ID,
    inject
} from '@angular/core';

import {
    FormBuilder,
    FormGroup,
    FormsModule,
    ReactiveFormsModule,
    Validators,
    ValidatorFn
} from '@angular/forms';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { isPlatformBrowser } from '@angular/common';

import { Button } from '../button/button';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { TranslateModule } from '@ngx-translate/core';

import { SERVICIOS } from '../../data/servicios.data';
import { Servicio } from '../../models/servicio.model';

import { LanguageService } from '../../services/languageService/language-service';
import { PresupuestoService } from '../../services/presupuestoService/presupuesto-service';
import { ToastService } from '../../services/toastService/toast-service';

import { SweetAlertIcon } from 'sweetalert2';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';


@Component({
    selector: 'app-form-presupuesto',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        Button,
        Select,
        DatePickerModule,
        FormsModule,
        TranslateModule
    ],
    templateUrl: './form-presupuesto.html',
    styleUrl: './form-presupuesto.scss'
})
export class FormPresupuesto implements OnInit {

    private destroyRef = inject(DestroyRef);

    @Input() servicioId?: number;

    servicios: Servicio[] = SERVICIOS;

    formulario: FormGroup;

    today = new Date();

    // Visibilidad de los campos dinámicos
    mostrarNumeroInvitados = false;
    mostrarNumeroCopias = false;
    requireLugar = false;

    isValid = true;
    isSubmitted = false;

    constructor(
        private fb: FormBuilder,
        private languageService: LanguageService,
        private presupuestoService: PresupuestoService,
        private toastService: ToastService,
        private router: Router,
        private translate: TranslateService
    ) {

        this.formulario = this.fb.group({

            // Campos comunes
            nombre: ['', Validators.required],

            email: ['', [
                Validators.required,
                Validators.email
            ]],

            telefono: ['', [
                Validators.required,
                Validators.pattern(/^[0-9]+$/)
            ]],

            servicio: [null, Validators.required],

            fecha: [this.today, Validators.required],

            mensaje: [''],

            // Campos dinámicos: inicialmente desactivados
            lugar: [{
                value: '',
                disabled: true
            }],

            numeroInvitados: [{
                value: '100',
                disabled: true
            }],

            numeroCopias: [{
                value: '15',
                disabled: true
            }]

        });
    }


    ngOnInit(): void {

        // Escuchamos los cambios de servicio
        this.formulario.get('servicio')?.valueChanges
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((servicio: Servicio | null) => {

                this.actualizarFormulario(servicio);

            });


        // Servicio inicial recibido desde el componente padre
        if (this.servicioId !== undefined) {

            const servicioInicial = this.servicios.find(
                servicio => servicio.id === this.servicioId
            );

            if (servicioInicial) {

                this.formulario.patchValue({
                    servicio: servicioInicial
                });

            }

        }

    }


    // =====================================================
    // CONFIGURACIÓN DE CAMPOS DINÁMICOS
    // =====================================================

    private actualizarFormulario(servicio: Servicio | null): void {

        // Determinamos qué campos necesita el servicio
        this.mostrarNumeroInvitados = !!servicio?.requiereNumeroInvitados;
        this.mostrarNumeroCopias = !!servicio?.requiereNumeroCopias;
        this.requireLugar = !!servicio?.requiereLugar;


        // Configuramos cada campo
        this.configurarCampo(
            'numeroInvitados',
            this.mostrarNumeroInvitados,
            '100',
            [
                Validators.required,
                Validators.pattern(/^[0-9]+$/),
                Validators.min(1)
            ]
        );

        this.configurarCampo(
            'numeroCopias',
            this.mostrarNumeroCopias,
            '15',
            [
                Validators.required,
                Validators.pattern(/^[0-9]+$/),
                Validators.min(15)
            ]
        );

        this.configurarCampo(
            'lugar',
            this.requireLugar,
            '',
            [
                Validators.required
            ]
        );

    }


    /**
     * Activa o desactiva un campo dinámico
     * y configura sus validadores según el servicio.
     */
    private configurarCampo(
        nombre: string,
        activo: boolean,
        valorInicial: string,
        validadores: ValidatorFn[]
    ): void {

        const control = this.formulario.get(nombre);

        if (!control) return;

        if (activo) {

            // Activamos el campo
            control.enable({ emitEvent: false });

            // Asignamos sus validadores
            control.setValidators(validadores);

            // Recuperamos el valor inicial si está vacío
            if (control.value === null || control.value === '') {
                control.setValue(valorInicial, { emitEvent: false });
            }

        } else {

            // Limpiamos validadores y contenido
            control.clearValidators();

            control.reset(valorInicial, { emitEvent: false });

            // Desactivamos el campo
            control.disable({ emitEvent: false });

        }

        control.updateValueAndValidity({ emitEvent: false });

    }

// =====================================================
// ENVÍO DEL FORMULARIO
// =====================================================

onSubmit(): void {

    this.isSubmitted = true;

    if (this.formulario.invalid) {
        this.formulario.markAllAsTouched();
        return;
    }

    const servicio = this.formulario.value.servicio;

    this.translate.get(servicio.nombre).subscribe(nombreTraducido => {

      //cambiamos el formato de la fecha a dd/mm/yyyy para que sea más legible en el correo
      const fechaOriginal = this.formulario.value.fecha;

      const fechaFormateada = fechaOriginal
    ? new Date(fechaOriginal).toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'Europe/Madrid'
    })
    : '';
        
    //ponemos el nombre del servicio traducido a espanol
      const datosFormulario = {
            ...this.formulario.value,
            fecha: fechaFormateada,
            servicio: {
                ...servicio,
                nombre: nombreTraducido
            }
        };

        this.presupuestoService.enviar(datosFormulario)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: (respuesta) => {
                    this.mostrarAlerta(
                        'success',
                        'TOASTS.SUCCESS',
                        'TOASTS.SUCCESS.SUBTITLE'
                    );

                    this.clear();
                },
                error: (error) => {
                    console.error(error);

                    this.mostrarAlerta(
                        'error',
                        'TOASTS.ERROR',
                        'TOASTS.ERROR.SUBTITLE'
                    );
                }
            });

    });
}

    // =====================================================
    // LIMPIEZA
    // =====================================================

    public clear(): void {

        this.formulario.reset({

            nombre: '',
            email: '',
            telefono: '',
            servicio: null,
            fecha: this.today,
            lugar: '',
            mensaje: '',
            numeroInvitados: '100',
            numeroCopias: '15'

        });

        // Dejamos todos los campos dinámicos desactivados
        this.actualizarFormulario(null);

        this.formulario.markAsPristine();
        this.formulario.markAsUntouched();

        this.isValid = true;
        this.isSubmitted = false;

    }


    // =====================================================
    // UTILIDADES
    // =====================================================

    get selectedLang(): string {
        return this.languageService.getCurrentLanguage();
    }

    get form() {
        return this.formulario.controls;
    }


    private mostrarAlerta(
        icon: SweetAlertIcon,
        mensaje: string,
        text: string
    ): void {

        this.toastService.showAlertWithSubtitle(
            'center',
            icon,
            mensaje,
            text,
            4000
        );

    }


    navigate(): void {
        this.router.navigate(['/politica-privacidad']);
    }

}
