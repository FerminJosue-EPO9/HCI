import { Component } from '@angular/core';

/**
 * Aviso verde de envío exitoso con palomita (formularios de Contacto y Voluntariado).
 * Uso: <app-mensaje-exito>¡Gracias por escribirnos!…</app-mensaje-exito>
 */
@Component({
  selector: 'app-mensaje-exito',
  styleUrl: './mensaje-exito.scss',
  template: `
    <span class="material-symbols-outlined mensaje-exito__icono">check_circle</span>
    <span><ng-content /></span>
  `,
  host: { class: 'mensaje-exito', role: 'status' },
})
export class MensajeExito {}
