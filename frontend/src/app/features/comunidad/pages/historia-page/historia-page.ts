import { Component, input } from '@angular/core';
import { AvisoProximamente } from '../../../../shared/components/aviso-proximamente/aviso-proximamente';
import { Historia } from '../../models/comunidad';

/** Página de una historia de Difusión (/comunidad/difusion/:slug). Contenido pendiente. */
@Component({
  imports: [AvisoProximamente],
  selector: 'app-historia-page',
  template: '<app-aviso-proximamente [titulo]="historia().titulo" />',
})
export class HistoriaPage {
  /** Historia resuelta por historiaResolver. */
  readonly historia = input.required<Historia>();
}
