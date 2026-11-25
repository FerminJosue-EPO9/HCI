import { Component } from '@angular/core';
import { EnlaceWhatsappPipe } from '../../../../shared/pipes/enlace-whatsapp-pipe';

/** Categoría de insumos que se reciben en especie. */
interface CategoriaInsumos {
  readonly icono: string;
  readonly titulo: string;
  readonly texto: string;
  readonly insumos: readonly string[];
  readonly prioridad: string;
}

/** Lugar donde se pueden entregar los donativos en especie. */
interface PuntoAcopio {
  readonly icono: string;
  readonly nombre: string;
  readonly texto: string;
}

/** Donaciones en especie: lo que más se necesita y los puntos de acopio en Xalapa. */
@Component({
  imports: [EnlaceWhatsappPipe],
  selector: 'app-donaciones-especie',
  styleUrl: './donaciones-especie.scss',
  templateUrl: './donaciones-especie.html',
})
export class DonacionesEspecie {
  protected readonly categorias: readonly CategoriaInsumos[] = [
    {
      icono: 'pets',
      titulo: 'Nutrición & Alimento',
      texto: 'Consumimos más de 45 kg de croquetas diarios entre albergue y hogares puente.',
      insumos: [
        'Croquetas para perro adulto (bultos sellados).',
        'Croquetas para cachorro perro y gatito (alta proteína).',
        'Sobres de alimento húmedo (Paté recovery / Gastro).',
        'Fórmula lactosustituta para neonatos huérfanos.',
      ],
      prioridad: 'Prioridad: Alta Demanda',
    },
    {
      icono: 'vaccines',
      titulo: 'Insumos Médicos',
      texto: 'Para curaciones ambulatorias y posoperatorio de esterilizaciones.',
      insumos: [
        'Gasas esterilizadas, torundas y vendas elásticas.',
        'Antisépticos (Microdacyn / Isodine / Solución fisiológica).',
        'Jeringas de 1ml, 3ml y 5ml con aguja estéril.',
        'Transportadoras plásticas (nuevas o usadas en buen estado).',
      ],
      prioridad: 'Uso Clínico Diario',
    },
    {
      icono: 'cleaning_services',
      titulo: 'Higiene & Acondicionamiento',
      texto: 'Mantenemos jaulas, áreas de cuarentena y camas totalmente sanitizadas.',
      insumos: [
        'Cloro, jabón neutro, pinol y detergente biodegradable.',
        'Cobijas limpias, toallas viejas y sábanas de algodón.',
        'Papel periódico por kilo para áreas de internamiento.',
        'Bolsas para basura biodegradables jumbo y tapetes absorbentes.',
      ],
      prioridad: 'Sanitización Continua',
    },
  ];

  protected readonly puntosAcopio: readonly PuntoAcopio[] = [
    {
      icono: 'home',
      nombre: 'Sede Loma Bonita',
      texto:
        'Colonia Loma Bonita, Xalapa, Ver. Entrega de bultos pesados de croquetas y medicamentos bajo cita previa confirmada.',
    },
    {
      icono: 'park',
      nombre: 'Punto Céntrico: Parque Juárez',
      texto:
        'Coordinamos recepción los días sábados frente a la escalinata del mirador para donadores de la zona centro y universitarios.',
    },
    {
      icono: 'water',
      nombre: 'Paseo de Los Lagos',
      texto:
        'Punto de entrega en la zona de la tirolesa durante nuestros fines de semana de recaudación ciudadana y paseo canino.',
    },
  ];
}
