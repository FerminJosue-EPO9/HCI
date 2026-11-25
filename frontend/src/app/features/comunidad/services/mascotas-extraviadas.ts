import { Service } from '@angular/core';
import { MascotaBuscada } from '../models/comunidad';

const CANELO: MascotaBuscada = {
  nombre: 'Canelo',
  especie: 'perro',
  detalle: 'Macho • 3 años',
  descripcion:
    'Lleva collar rojo sin placa. Se asustó con la pirotecnia y corrió hacia la carretera.',
  zona: 'Las Trancas (cerca de la iglesia)',
  fecha: '18 de Octubre 2024',
  imagen: 'assets/images/extraviados/canelo.jpg',
  alt: 'Canelo, perro mestizo color caramelo, extraviado en Las Trancas',
  mensajeWhatsapp: 'Información sobre Canelo en Las Trancas',
};

const MISI: MascotaBuscada = {
  nombre: 'Misi',
  especie: 'gato',
  detalle: 'Hembra esterilizada',
  descripcion:
    'Tiene una manchita blanca en el hocico. Es muy tímida, no intentar agarrar de golpe.',
  zona: 'Av. Araucarias / Indeco Ánimas',
  fecha: '16 de Octubre 2024',
  imagen: 'assets/images/extraviados/misi.jpg',
  alt: 'Misi, gata gris con blanco de ojos verdes, extraviada en Av. Araucarias',
  mensajeWhatsapp: 'Información sobre Misi en Araucarias',
};

/**
 * Historial de mascotas extraviadas que sus familias buscan.
 * Por ahora son fichas de ejemplo (Canelo y Misi repetidos) para mostrar la paginación.
 */
@Service()
export class MascotasExtraviadas {
  readonly lista: readonly MascotaBuscada[] = [
    ...[CANELO, MISI, CANELO, MISI, MISI, CANELO, MISI, CANELO, CANELO, MISI, CANELO, MISI],
    ...[CANELO, MISI, CANELO, MISI, MISI, CANELO, MISI, CANELO, CANELO, MISI, CANELO, MISI],
  ];
}
