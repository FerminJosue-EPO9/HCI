import { Component } from '@angular/core';
import { AvisoProximamente } from '../../../../shared/components/aviso-proximamente/aviso-proximamente';

/** Términos de uso (contenido pendiente). */
@Component({
  imports: [AvisoProximamente],
  selector: 'app-terminos-page',
  template: '<app-aviso-proximamente titulo="Términos de uso" />',
})
export class TerminosPage {}
