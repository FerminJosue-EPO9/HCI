import { inject, Pipe, PipeTransform } from '@angular/core';
import { Organizacion } from '../../core/services/organizacion';

/**
 * Convierte un mensaje en el enlace de WhatsApp de la organización.
 * `[href]="'Hola, quiero adoptar' | enlaceWhatsapp"` · sin mensaje: `'' | enlaceWhatsapp`.
 */
@Pipe({ name: 'enlaceWhatsapp' })
export class EnlaceWhatsappPipe implements PipeTransform {
  private readonly organizacion = inject(Organizacion);

  transform(mensaje: string): string {
    return this.organizacion.enlaceWhatsapp(mensaje);
  }
}
