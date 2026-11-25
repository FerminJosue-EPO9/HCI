import { Component } from '@angular/core';
import { AvisoProximamente } from '../../../../shared/components/aviso-proximamente/aviso-proximamente';

/** Políticas de privacidad (contenido pendiente). */
@Component({
  imports: [AvisoProximamente],
  selector: 'app-privacidad-page',
  template: '<app-aviso-proximamente titulo="Políticas de privacidad" />',
})
export class PrivacidadPage {}
