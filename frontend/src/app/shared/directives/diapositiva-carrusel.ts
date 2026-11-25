import { Directive, inject, TemplateRef } from '@angular/core';

/**
 * Marca un elemento como diapositiva de <app-carrusel>:
 * `<div *appDiapositivaCarrusel>…</div>`. El carrusel envuelve cada una en su marco
 * accesible y decide cuál se muestra.
 */
@Directive({ selector: '[appDiapositivaCarrusel]' })
export class DiapositivaCarrusel {
  readonly plantilla = inject<TemplateRef<unknown>>(TemplateRef);
}
