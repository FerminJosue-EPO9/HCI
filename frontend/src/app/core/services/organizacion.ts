import { Service } from '@angular/core';

/** Datos de contacto de Patitas Suaves Xalapa que se repiten en todo el sitio. */
@Service()
export class Organizacion {
  readonly nombre = 'Patitas Suaves Xalapa';
  readonly lema = 'Buscando hacer un cambio en la sociedad';
  /** Número de WhatsApp tal como se muestra en pantalla. */
  readonly whatsapp = '971 185 6342';
  readonly correo = 'patitassuavesxalapa@gmail.com';
  readonly facebook = 'Rescate Animal Patitas Suaves';
  readonly instagram = '@patitassuavesxalapa';
  readonly ubicacion = 'Colonia Loma Bonita, Xalapa, Veracruz.';

  /** Número en formato internacional (México) para los enlaces wa.me. */
  private readonly whatsappInternacional = '529711856342';

  /** Enlace para abrir el chat de WhatsApp, opcionalmente con un mensaje ya escrito. */
  enlaceWhatsapp(mensaje?: string): string {
    const chat = `https://wa.me/${this.whatsappInternacional}`;
    return mensaje ? `${chat}?text=${encodeURIComponent(mensaje)}` : chat;
  }
}
