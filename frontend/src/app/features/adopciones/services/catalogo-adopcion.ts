import { computed, inject, Service, signal } from '@angular/core';
import { ClaveFiltro, FiltrosCatalogo, GrupoFiltro, TODOS } from '../models/filtro-catalogo';
import { Mascotas } from './mascotas';

const SIN_FILTROS: FiltrosCatalogo = { especie: TODOS, tamano: TODOS, etapa: TODOS };

/**
 * Estado del catálogo de adopción: filtros activos y mascotas que cumplen con ellos.
 * Se provee en AdopcionesPage, así que los filtros vuelven a "Todos" al salir de la página.
 */
@Service({ autoProvided: false })
export class CatalogoAdopcion {
  private readonly mascotas = inject(Mascotas).disponibles;

  readonly grupos: readonly GrupoFiltro[] = [
    {
      clave: 'especie',
      etiqueta: 'Especie',
      opciones: [
        { valor: TODOS, etiqueta: 'Todos' },
        { valor: 'perro', etiqueta: 'Perros' },
        { valor: 'gato', etiqueta: 'Gatos' },
      ],
    },
    {
      clave: 'tamano',
      etiqueta: 'Tamaño',
      opciones: [
        { valor: TODOS, etiqueta: 'Todos' },
        { valor: 'chico', etiqueta: 'Chico' },
        { valor: 'mediano', etiqueta: 'Mediano' },
        { valor: 'grande', etiqueta: 'Grande' },
      ],
    },
    {
      clave: 'etapa',
      etiqueta: 'Etapa de Vida',
      opciones: [
        { valor: TODOS, etiqueta: 'Todas' },
        { valor: 'cachorro', etiqueta: 'Cachorro' },
        { valor: 'adulto', etiqueta: 'Adulto' },
        { valor: 'senior', etiqueta: 'Avanzada' },
      ],
    },
  ];

  private readonly filtrosActivos = signal<FiltrosCatalogo>(SIN_FILTROS);
  readonly filtros = this.filtrosActivos.asReadonly();

  readonly visibles = computed(() => {
    const { especie, tamano, etapa } = this.filtrosActivos();
    return this.mascotas.filter(
      (mascota) =>
        (especie === TODOS || mascota.especie === especie) &&
        (tamano === TODOS || mascota.tamano === tamano) &&
        (etapa === TODOS || mascota.etapa === etapa),
    );
  });

  readonly resumen = computed(() => {
    const total = this.visibles().length;
    return total === 1
      ? 'Mostrando 1 peludo listo para adopción'
      : `Mostrando ${total} peludos listos para adopción`;
  });

  seleccionar(clave: ClaveFiltro, valor: string): void {
    this.filtrosActivos.update((filtros) => ({ ...filtros, [clave]: valor }));
  }

  restablecer(): void {
    this.filtrosActivos.set(SIN_FILTROS);
  }
}
