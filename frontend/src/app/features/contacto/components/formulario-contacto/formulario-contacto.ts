import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { MensajeExito } from '../../../../shared/components/mensaje-exito/mensaje-exito';
import { EnlaceWhatsappPipe } from '../../../../shared/pipes/enlace-whatsapp-pipe';
import { EstadoEnvio, MensajeContacto } from '../../models/mensaje-contacto';

const MENSAJE_VACIO: MensajeContacto = { nombre: '', correo: '', asunto: '', mensaje: '' };

/** Tiempo que simula el envío del mensaje. */
const DURACION_ENVIO = 900;
/** Tiempo que el botón muestra "Mensaje enviado con éxito". */
const DURACION_CONFIRMACION = 5000;

/**
 * Sección "¡Queremos escucharte…!": formulario de contacto (el envío se simula; aún no hay
 * servidor), mapa y datos del refugio. Los campos obligatorios usan la validación nativa.
 */
@Component({
  imports: [FormField, EnlaceWhatsappPipe, MensajeExito],
  selector: 'app-formulario-contacto',
  styleUrl: './formulario-contacto.scss',
  templateUrl: './formulario-contacto.html',
})
export class FormularioContacto {
  protected readonly asuntos = [
    { valor: 'adopcion', etiqueta: 'Proceso de Adopción Responsable' },
    { valor: 'cita-visita', etiqueta: 'Coordinar Cita en Albergue' },
    { valor: 'donativo', etiqueta: 'Donativo en Especie / Medicamentos' },
    { valor: 'voluntariado', etiqueta: 'Voluntariado y Hogar Temporal' },
    { valor: 'reporte', etiqueta: 'Reporte de Rescate / Caso Crítico' },
    { valor: 'otro', etiqueta: 'Otro Asunto' },
  ] as const;

  protected readonly datos = signal<MensajeContacto>({ ...MENSAJE_VACIO });
  protected readonly formulario = form(this.datos, (campo) => {
    required(campo.nombre);
    required(campo.correo);
    email(campo.correo);
    required(campo.asunto);
    required(campo.mensaje);
  });

  protected readonly estado = signal<EstadoEnvio>('inicial');
  /** El agradecimiento aparece al primer envío y ya no se oculta. */
  protected readonly agradecimientoVisible = signal(false);
  protected readonly textoBoton = computed(
    () =>
      ({
        inicial: 'Enviar mensaje',
        enviando: 'Enviando...',
        enviado: 'Mensaje enviado con éxito',
        listo: 'Enviar otro mensaje',
      })[this.estado()],
  );

  private readonly temporizadores: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.temporizadores.forEach(clearTimeout));
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    submit(this.formulario, async () => {
      this.estado.set('enviando');
      this.esperar(DURACION_ENVIO, () => {
        this.estado.set('enviado');
        this.agradecimientoVisible.set(true);
        this.datos.set({ ...MENSAJE_VACIO });
        this.formulario().reset();
        this.esperar(DURACION_CONFIRMACION, () => this.estado.set('listo'));
      });
      return undefined;
    });
  }

  private esperar(milisegundos: number, accion: () => void): void {
    this.temporizadores.push(setTimeout(accion, milisegundos));
  }
}
