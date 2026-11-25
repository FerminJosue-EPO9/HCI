import { Service } from '@angular/core';
import { Historia } from '../models/comunidad';

/** Historias del canal de Difusión (cada una tendrá su página en /comunidad/difusion/<slug>). */
@Service()
export class Historias {
  readonly lista: readonly Historia[] = [
    {
      slug: 'beto-nuevo-hogar',
      titulo: 'Final feliz: Beto en su nuevo hogar',
      testimonio:
        "“Conocimos a 'Beto' en la feria de adopciones de Los Lagos. El equipo de Patitas Suaves nos dio todo su expediente médico completo y nos acompañó en la adaptación. Es la alegría de nuestro hogar.”",
      imagen: 'assets/images/historias/beto.jpg',
      alt: 'Familia abrazando a Beto, perro rescatado, en la sala de su casa',
    },
    {
      slug: 'jornada-esterilizacion',
      titulo: 'Jornada de esterilización masiva',
      testimonio:
        '“Gracias a los costos accesibles pude esterilizar a dos gatitas comunitarias de mi calle. El trato de los médicos fue impecable y profesional. De verdad cambian la realidad de la colonia.”',
      imagen: 'assets/images/historias/jornada-esterilizacion.jpg',
      alt: 'Veterinaria y voluntaria revisando a una gatita en recuperación',
    },
    {
      slug: 'entrega-acopio',
      titulo: 'Entrega de acopio para el refugio',
      testimonio:
        '“En cada evento como Disco Inferno llevamos bultos de croqueta. Es reconfortante saber que el 100% de lo recaudado llega a los platos de los más de 120 perritos que están sanando.”',
      imagen: 'assets/images/historias/entrega-acopio.jpg',
      alt: 'Voluntarios descargando costales de alimento frente al refugio',
    },
  ];

  buscar(slug: string | null): Historia | undefined {
    return this.lista.find((historia) => historia.slug === slug);
  }
}
