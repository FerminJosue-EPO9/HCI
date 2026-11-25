import { EtapaVida, Especie, Tamano } from './mascota';

/** Valor de un filtro que no restringe nada ("Todos" / "Todas"). */
export const TODOS = 'todos';

/** Filtros activos del catálogo. */
export interface FiltrosCatalogo {
  readonly especie: Especie | typeof TODOS;
  readonly tamano: Tamano | typeof TODOS;
  readonly etapa: EtapaVida | typeof TODOS;
}

export type ClaveFiltro = keyof FiltrosCatalogo;

/** Grupo de botones de un filtro (Especie, Tamaño, Etapa de Vida). */
export interface GrupoFiltro {
  readonly clave: ClaveFiltro;
  readonly etiqueta: string;
  readonly opciones: readonly { readonly valor: string; readonly etiqueta: string }[];
}
