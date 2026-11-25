import {
  Component,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { Mascota } from '../../models/mascota';
import { SolicitudAdopcion } from '../../models/solicitud-adopcion';

const SOLICITUD_VACIA: SolicitudAdopcion = {
  nombre: '',
  telefono: '',
  colonia: '',
  otrasMascotas: 'no',
  motivo: '',
};

/**
 * Diálogo modal (<dialog> nativo) con la solicitud de adopción de la mascota elegida.
 * Se abre cuando `mascota` tiene valor y avisa con `cerrado` al cerrarse (botones, Escape…).
 * Los campos obligatorios usan la validación nativa del navegador.
 */
@Component({
  imports: [FormField],
  selector: 'app-dialogo-adopcion',
  styleUrl: './dialogo-adopcion.scss',
  templateUrl: './dialogo-adopcion.html',
})
export class DialogoAdopcion {
  readonly mascota = input<Mascota | null>(null);
  readonly cerrado = output<void>();

  protected readonly solicitud = signal<SolicitudAdopcion>({ ...SOLICITUD_VACIA });
  protected readonly formulario = form(this.solicitud, (campo) => {
    required(campo.nombre);
    required(campo.telefono);
    required(campo.colonia);
  });

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');
  private readonly ventana = inject(DOCUMENT).defaultView;

  constructor() {
    effect(() => {
      const dialogo = this.dialogo().nativeElement;
      if (this.mascota() && !dialogo.open) {
        dialogo.showModal();
      } else if (!this.mascota() && dialogo.open) {
        dialogo.close();
      }
    });
  }

  protected cerrar(): void {
    this.dialogo().nativeElement.close();
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    submit(this.formulario, async () => {
      this.ventana?.alert(
        '¡Muchas gracias por postularte! Tu solicitud ha sido registrada en el sistema de Patitas Suaves Xalapa. Nos pondremos en contacto contigo pronto vía WhatsApp.',
      );
      this.cerrar();
      this.solicitud.set({ ...SOLICITUD_VACIA });
      this.formulario().reset();
      return undefined;
    });
  }
}
