import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Contenido provisional de una página que todavía no existe (Privacidad, Términos, historias…). */
@Component({
  imports: [RouterLink],
  selector: 'app-aviso-proximamente',
  styleUrl: './aviso-proximamente.scss',
  templateUrl: './aviso-proximamente.html',
})
export class AvisoProximamente {
  readonly titulo = input.required<string>();
  readonly texto = input(
    'Estamos preparando este contenido. Mientras tanto, puedes volver al inicio o escribirnos si tienes alguna duda.',
  );
}
