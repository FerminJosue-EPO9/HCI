import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Organizacion } from '../../core/services/organizacion';

/** Barra flotante inferior con WhatsApp directo y acceso a donaciones (todas las páginas). */
@Component({
  imports: [RouterLink],
  selector: 'app-barra-contacto',
  styleUrl: './barra-contacto.scss',
  templateUrl: './barra-contacto.html',
})
export class BarraContacto {
  protected readonly organizacion = inject(Organizacion);
}
