/** Enlace a una página del sitio (menú del encabezado y "Enlaces rápidos" del pie). */
export interface EnlaceNavegacion {
  readonly etiqueta: string;
  /** Ruta absoluta del router, p. ej. `/adopciones`. */
  readonly ruta: string;
  /** `true` si solo debe marcarse activo con la ruta exacta (Inicio). */
  readonly exacta?: boolean;
  /** Letrero que resume la página en el menú de celulares y tabletas. */
  readonly descripcion: string;
  /** Submenú de la barra de computadora: secciones de la página. */
  readonly secciones?: readonly SeccionNavegacion[];
}

/** Sección de una página a la que lleva el submenú (`ruta#fragmento`). */
export interface SeccionNavegacion {
  readonly etiqueta: string;
  /** Id del elemento de destino dentro de la página. */
  readonly fragmento: string;
}
