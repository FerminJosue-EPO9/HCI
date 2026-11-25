import { BotonWhatsapp, DatoEvento, ImagenEvento, TramoTexto } from './evento';

/** Pestañas de la página Comunidad; su id también es el #fragmento de la dirección. */
export type IdPestana = 'cartelera' | 'extraviados' | 'historias';

export interface PestanaComunidad {
  readonly id: IdPestana;
  readonly icono: string;
  readonly etiqueta: string;
}

/** Evento de la "Cartelera de Eventos Destacados". */
export interface EventoCartelera {
  readonly insignia: string;
  readonly titulo: string;
  readonly descripcion: readonly TramoTexto[];
  readonly datos: readonly DatoEvento[];
  /** Fecha y horario (etiquetas redondas). */
  readonly fechas: readonly { readonly icono: string; readonly texto: string }[];
  readonly ubicacion: string;
  readonly boton: BotonWhatsapp;
  readonly imagen: ImagenEvento;
}

/** Ficha de una mascota extraviada que su familia busca. */
export interface MascotaBuscada {
  readonly nombre: string;
  readonly especie: 'perro' | 'gato';
  readonly detalle: string;
  readonly descripcion: string;
  readonly zona: string;
  readonly fecha: string;
  readonly imagen: string;
  readonly alt: string;
  readonly mensajeWhatsapp: string;
}

/** Historia del canal de Difusión. */
export interface Historia {
  /** Identificador en la dirección: /comunidad/difusion/<slug>. */
  readonly slug: string;
  readonly titulo: string;
  readonly testimonio: string;
  readonly imagen: string;
  readonly alt: string;
}
