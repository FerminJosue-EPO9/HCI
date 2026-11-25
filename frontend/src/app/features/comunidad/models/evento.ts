/** Piezas de los carteles de la Cartelera de Eventos. */

/** Parte de un párrafo; `destacado` la muestra en negritas. */
export interface TramoTexto {
  readonly texto: string;
  readonly destacado?: boolean;
}

/** Recuadro de dato grande dentro del cartel ("$30 MXN · Precio Unitario Solidario"). */
export interface DatoEvento {
  readonly icono: string;
  readonly valor: string;
  readonly unidad?: string;
  readonly descripcion: string;
}

/** Imagen del cartel con sus dimensiones reales (para mantener su proporción). */
export interface ImagenEvento {
  readonly ruta: string;
  readonly alt: string;
  readonly ancho: number;
  readonly alto: number;
}

/** Botón que abre WhatsApp con un mensaje ya escrito. */
export interface BotonWhatsapp {
  readonly texto: string;
  readonly mensaje: string;
}
