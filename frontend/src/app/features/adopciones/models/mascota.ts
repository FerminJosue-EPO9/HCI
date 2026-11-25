export type Especie = 'perro' | 'gato';
export type Tamano = 'chico' | 'mediano' | 'grande';
export type EtapaVida = 'cachorro' | 'adulto' | 'senior';

/** Mascota del catálogo de adopción. */
export interface Mascota {
  readonly nombre: string;
  readonly especie: Especie;
  readonly tamano: Tamano;
  readonly etapa: EtapaVida;
  readonly sexo: 'Macho' | 'Hembra';
  readonly peso: string;
  /** Etiqueta sobre la foto, p. ej. "Perro · 1 año". */
  readonly etiqueta: string;
  /** Descripción para el diálogo de solicitud, p. ej. "Perro mestizo, 1 año". */
  readonly detalle: string;
  readonly descripcion: string;
  readonly imagen: string;
}
