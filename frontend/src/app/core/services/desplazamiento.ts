import { ViewportScroller } from '@angular/common';
import { DestroyRef, DOCUMENT, inject, Service } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, Scroll } from '@angular/router';
import { filter } from 'rxjs';

/**
 * Desplazamiento de la ventana al navegar. Sustituye al del router porque el documento
 * usa `scroll-behavior: smooth` y el router animaría también los cambios de página:
 * - Página nueva: arriba, sin animación (como al abrir una página).
 * - Atrás / adelante: la posición en la que se dejó la página, sin animación.
 * - Enlace con #ancla: hasta el elemento; con animación si es la misma página (también si se
 *   vuelve a elegir el mismo enlace: el router no ignora la misma dirección, ver app.config.ts).
 * Las navegaciones con `scroll: 'manual'` no se tocan (p. ej. las pestañas de Comunidad).
 * Se activa una vez al arrancar la app (ver app.config.ts).
 */
@Service()
export class Desplazamiento {
  private readonly router = inject(Router);
  private readonly ventana = inject(ViewportScroller);
  private readonly documento = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private rutaActual = '';

  iniciar(): void {
    this.ventana.setHistoryScrollRestoration('manual');
    this.router.events
      .pipe(
        filter((evento): evento is Scroll => evento instanceof Scroll),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((evento) => this.desplazar(evento));
  }

  private desplazar(evento: Scroll): void {
    const ruta = evento.routerEvent.url.split(/[?#]/)[0];
    const mismaPagina = ruta === this.rutaActual;
    this.rutaActual = ruta;

    if (evento.scrollBehavior === 'manual') {
      return;
    }
    const destino = evento.anchor ? this.documento.getElementById(evento.anchor) : null;
    if (evento.position) {
      this.ventana.scrollToPosition(evento.position, { behavior: 'instant' });
    } else if (destino) {
      // Al abrir el sitio directo en un #ancla las fuentes aún cargan y, al llegar, cambian el alto
      // del texto y moverían el destino: se espera a que terminen (si ya cargaron, es inmediato).
      // scrollIntoView respeta el scroll-margin-top del destino (mixin destino-de-ancla).
      const comportamiento: ScrollBehavior = mismaPagina ? 'smooth' : 'instant';
      (this.documento.fonts?.ready ?? Promise.resolve()).then(() =>
        destino.scrollIntoView({ behavior: comportamiento }),
      );
    } else if (!mismaPagina) {
      this.ventana.scrollToPosition([0, 0], { behavior: 'instant' });
    }
  }
}
