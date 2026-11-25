import { Service } from '@angular/core';
import { Mascota } from '../models/mascota';

/** Mascotas disponibles para adopción. */
@Service()
export class Mascotas {
  readonly disponibles: readonly Mascota[] = [
    {
      nombre: 'Rocky',
      especie: 'perro',
      tamano: 'mediano',
      etapa: 'adulto',
      sexo: 'Macho',
      peso: '18 kg',
      etiqueta: 'Perro · 1 año',
      detalle: 'Perro mestizo, 1 año',
      descripcion:
        'Rescatado de atropellamiento en Av. Lázaro Cárdenas. Pasó por cirugía de cadera y...',
      imagen: 'assets/images/mascotas/rocky.png',
    },
    {
      nombre: 'Mía',
      especie: 'gato',
      tamano: 'chico',
      etapa: 'cachorro',
      sexo: 'Hembra',
      peso: '3.2 kg',
      etiqueta: 'Gata · 8 meses',
      detalle: 'Gata carey, 8 meses',
      descripcion:
        'Hermosa gata carey con patrón tricolor único. Tímida durante los primeros 10...',
      imagen: 'assets/images/mascotas/mia.png',
    },
    {
      nombre: 'Boby',
      especie: 'perro',
      tamano: 'chico',
      etapa: 'senior',
      sexo: 'Macho',
      peso: '9 kg',
      etiqueta: 'Perro · 8 años',
      detalle: 'Senior mestizo, 8 años',
      descripcion:
        'Un caballero de la tercera edad. No destruye muebles, sabe pasear con correa sin jalar y...',
      imagen: 'assets/images/mascotas/boby.png',
    },
    {
      nombre: 'Chispa',
      especie: 'perro',
      tamano: 'mediano',
      etapa: 'cachorro',
      sexo: 'Hembra',
      peso: '6 kg',
      etiqueta: 'Cachorra · 4 meses',
      detalle: 'Cachorra mestiza, 4 meses',
      descripcion:
        'Llegó a nosotros en estado de inanición severo. Hoy es un torbellino de alegría,...',
      imagen: 'assets/images/mascotas/chispa.png',
    },
    {
      nombre: 'Duque',
      especie: 'perro',
      tamano: 'grande',
      etapa: 'adulto',
      sexo: 'Macho',
      peso: '26 kg',
      etiqueta: 'Perro · 2 años',
      detalle: 'Cruza Labrador, 2 años',
      descripcion:
        'Cruza de labrador noble, inteligente y equilibrado. Camina al lado sin tirar de la...',
      // Pendiente: foto propia de Duque (por ahora comparte la de Chispa)
      imagen: 'assets/images/mascotas/chispa.png',
    },
    {
      nombre: 'Pelusa',
      especie: 'gato',
      tamano: 'chico',
      etapa: 'adulto',
      sexo: 'Macho',
      peso: '4.1 kg',
      etiqueta: 'Gato · 1.5 años',
      detalle: 'Gato blanco, 1.5 años',
      descripcion:
        'Gato blanco de pelaje sedoso y ojos bicolores. Es tranquilo, educado en el arenero...',
      imagen: 'assets/images/mascotas/pelusa.png',
    },
  ];
}
