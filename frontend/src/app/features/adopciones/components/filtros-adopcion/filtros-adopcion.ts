import { Component, inject } from '@angular/core';
import { CatalogoAdopcion } from '../../services/catalogo-adopcion';

/** Tarjeta de filtros del catálogo (especie, tamaño y etapa de vida) con el conteo de resultados. */
@Component({
  selector: 'app-filtros-adopcion',
  styleUrl: './filtros-adopcion.scss',
  templateUrl: './filtros-adopcion.html',
})
export class FiltrosAdopcion {
  protected readonly catalogo = inject(CatalogoAdopcion);
}
