import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Historia } from '../models/comunidad';
import { Historias } from './historias';

/** Historia de /comunidad/difusion/:slug; si no existe, vuelve a la pestaña Difusión. */
export const historiaResolver: ResolveFn<Historia> = (ruta) => {
  const historia = inject(Historias).buscar(ruta.paramMap.get('slug'));
  if (historia) {
    return historia;
  }
  const router = inject(Router);
  return new RedirectCommand(router.createUrlTree(['/comunidad'], { fragment: 'historias' }));
};

/** Título de la pestaña del navegador para la página de una historia. */
export const tituloHistoriaResolver: ResolveFn<string> = (ruta) =>
  inject(Historias).buscar(ruta.paramMap.get('slug'))?.titulo ?? 'Difusión';
