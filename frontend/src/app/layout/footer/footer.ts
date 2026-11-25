import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Navegacion } from '../../core/services/navegacion';
import { Organizacion } from '../../core/services/organizacion';

/** Pie de página: igual en todas las páginas; la página actual se marca en oro. */
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly paginas = inject(Navegacion).paginas;
  protected readonly organizacion = inject(Organizacion);
}
