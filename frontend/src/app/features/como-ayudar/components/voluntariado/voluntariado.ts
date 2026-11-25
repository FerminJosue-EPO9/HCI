import { Component, signal } from '@angular/core';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { MensajeExito } from '../../../../shared/components/mensaje-exito/mensaje-exito';
import { RegistroVoluntario } from '../../models/registro-voluntario';

const REGISTRO_VACIO: RegistroVoluntario = {
  nombre: '',
  telefono: '',
  area: '',
  disponibilidad: '',
  comentarios: '',
};

/** Programa de voluntariado: formas de participar y formulario de inscripción. */
@Component({
  imports: [FormField, MensajeExito],
  selector: 'app-voluntariado',
  styleUrl: './voluntariado.scss',
  templateUrl: './voluntariado.html',
})
export class Voluntariado {
  protected readonly formasDeAyudar = [
    {
      icono: 'volunteer_activism',
      titulo: 'Hogares Temporales (Fosters)',
      texto:
        'Brinda techo provisional a cachorros o perritos en recuperación posoperatoria mientras encuentran su familia definitiva. Nosotros cubrimos alimento y medicinas.',
    },
    {
      icono: 'school',
      titulo: 'Servicio Social & Prácticas',
      texto:
        'Áreas de Veterinaria, Comunicación, Diseño Gráfico, Trabajo Social y Logística de Eventos.',
    },
    {
      icono: 'directions_walk',
      titulo: 'Paseos y Socialización',
      texto:
        'Sábados de recreación y rehabilitación de confianza con perritos rescatados en parques de Xalapa.',
    },
  ] as const;

  protected readonly areas = [
    { valor: 'hogar-temporal', etiqueta: 'Hogar Temporal (Foster)' },
    { valor: 'servicio-social', etiqueta: 'Servicio Social / Prácticas UV u otra' },
    { valor: 'eventos-volovanes', etiqueta: 'Apoyo en Eventos y Venta de Volovanes' },
    { valor: 'paseos-rehabilitacion', etiqueta: 'Paseos y Socialización en Refugio' },
    { valor: 'diseno-redes', etiqueta: 'Fotografía, Diseño y Redes Sociales' },
  ] as const;

  protected readonly horarios = [
    { valor: 'fines-semana', etiqueta: 'Fines de semana (Sábados/Domingos)' },
    { valor: 'entre-semana-tardes', etiqueta: 'Entre semana por las tardes' },
    { valor: 'entre-semana-mananas', etiqueta: 'Entre semana por las mañanas' },
    { valor: 'tiempo-completo', etiqueta: 'Disponible tiempo completo / Home Office' },
  ] as const;

  protected readonly registro = signal<RegistroVoluntario>({ ...REGISTRO_VACIO });
  protected readonly formulario = form(this.registro, (campo) => {
    required(campo.nombre);
    required(campo.telefono);
    required(campo.area);
    required(campo.disponibilidad);
  });
  /** Agradecimiento que aparece bajo el botón después de enviar. */
  protected readonly agradecimiento = signal<string | null>(null);

  protected enviar(evento: Event): void {
    evento.preventDefault();
    submit(this.formulario, async () => {
      const nombre = this.registro().nombre;
      this.agradecimiento.set(
        `¡Muchísimas gracias, ${nombre}! Tu solicitud de voluntariado ha sido registrada. Te escribiremos a WhatsApp pronto.`,
      );
      this.registro.set({ ...REGISTRO_VACIO });
      this.formulario().reset();
      return undefined;
    });
  }
}
