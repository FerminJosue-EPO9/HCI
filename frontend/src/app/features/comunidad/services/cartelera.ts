import { Service } from '@angular/core';
import { EventoCartelera } from '../models/comunidad';

const SEDE_REVOLUCION = 'Col. Revolución, Calle Roque González #7A (atrás de Bomberos)';

/** Eventos de la "Cartelera de Eventos Destacados". */
@Service()
export class Cartelera {
  readonly eventos: readonly EventoCartelera[] = [
    {
      insignia: '¡Horneados con amor! · Venta con causa',
      titulo: 'Volovanes Caseros Xalapeños: Crujientes, Rellenos y Solidarios',
      descripcion: [
        {
          texto:
            'Cada volován adquirido aporta directamente al fondo de costales de croquetas y rehabilitación física para perritos como los de nuestro refugio. ¡Pide los tuyos para el desayuno o la merienda!',
        },
      ],
      datos: [
        {
          icono: 'restaurant',
          valor: '$30',
          unidad: 'MXN',
          descripcion: 'Precio Unitario Solidario',
        },
      ],
      fechas: [
        { icono: 'calendar_today', texto: 'Fecha: 22 de octubre de 2026' },
        { icono: 'schedule', texto: 'A partir de las 9:00 AM' },
      ],
      ubicacion: SEDE_REVOLUCION,
      boton: {
        texto: 'Pedir por WhatsApp al 971 185 6342',
        mensaje: 'Hola, quisiera pedir volovanes solidarios',
      },
      imagen: {
        ruta: 'assets/images/eventos/volovanes.jpg',
        alt: 'Volovanes Caseros con Causa Patitas Suaves',
        ancho: 512,
        alto: 508,
      },
    },
    {
      insignia: 'Evento benéfico oficial · Concurso de disfraces',
      titulo: 'DISCO INFERNO Vol. 5',
      descripcion: [
        { texto: '¡Disfrázate, diviértete y ayuda! Concurso de disfraces con más de ' },
        { texto: '$5,000 MXN en premios', destacado: true },
        {
          texto:
            ' y donaciones de recaudación directa para el refugio de animalitos. Seremos centro de acopio para donaciones en especie.',
        },
      ],
      datos: [
        {
          icono: 'military_tech',
          valor: '$4,000',
          descripcion: '1er Lugar ($2,000 ef. + $2,000 pr.)',
        },
        { icono: 'workspace_premium', valor: '2° y 3°', descripcion: '2°: $1,000 · 3°: 1 Caguama' },
      ],
      fechas: [
        { icono: 'calendar_today', texto: 'Fecha: 30 de Octubre 2026' },
        { icono: 'schedule', texto: 'A partir de las 11:00 pm.' },
      ],
      ubicacion: SEDE_REVOLUCION,
      boton: {
        texto: 'Más Informes por WhatsApp (971 185 6342)',
        mensaje: 'Hola, quiero informes de Disco Inferno',
      },
      imagen: {
        ruta: 'assets/images/eventos/disco-inferno.jpg',
        alt: 'Disco Inferno Vol. 5 Cartel Oficial',
        ancho: 512,
        alto: 507,
      },
    },
    {
      insignia: '¡Cupos limitados! · Campaña preventiva',
      titulo: 'Campaña de Esterilización a Bajo Costo',
      descripcion: [
        {
          texto:
            'La esterilización es la única cura ética a la sobrepoblación y abandono. Acércate con tu perrito o michi a nuestra jornada de apoyo social.',
        },
      ],
      datos: [
        { icono: 'pets', valor: '$400', descripcion: 'Perros (hasta 25 kg)' },
        { icono: 'cruelty_free', valor: '$350', descripcion: 'Gatos y Gatas' },
      ],
      fechas: [
        { icono: 'calendar_today', texto: 'Próxima Fecha: 22 de Octubre' },
        { icono: 'schedule', texto: 'A partir de las 9:00 AM' },
      ],
      ubicacion: SEDE_REVOLUCION,
      boton: {
        texto: 'Apartar Cita por WhatsApp (971 185 6342)',
        mensaje: 'Hola, quisiera apartar cita de esterilizacion',
      },
      imagen: {
        ruta: 'assets/images/eventos/esterilizacion.jpg',
        alt: 'Campaña de Esterilización Patitas Suaves',
        ancho: 512,
        alto: 511,
      },
    },
  ];
}
