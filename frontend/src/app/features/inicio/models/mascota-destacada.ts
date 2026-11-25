/** Mascota de la sección "Amiguitos listos para llenar tu hogar de amor". */
export interface MascotaDestacada {
  readonly nombre: string;
  readonly edad: string;
  readonly descripcion: string;
  readonly imagen: string;
}

/** Cifra de impacto de la portada ("+500 Vidas salvadas…"). */
export interface CifraImpacto {
  readonly valor: string;
  readonly descripcion: string;
}
