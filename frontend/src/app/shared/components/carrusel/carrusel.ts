import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChildren, input, linkedSignal } from '@angular/core';
import { DiapositivaCarrusel } from '../../directives/diapositiva-carrusel';

/** Variante visual de las diapositivas. */
export type VarianteCarrusel = 'evento' | 'cartel' | 'cuadricula';

let siguienteId = 0;

/**
 * Carrusel que muestra una diapositiva a la vez. Se cambia con las flechas, con ← → (con el
 * foco dentro) o deslizando el dedo; al llegar al final da la vuelta. Con una sola
 * diapositiva oculta las flechas. Las diapositivas se declaran con *appDiapositivaCarrusel.
 *
 * Variantes:
 * - `evento` (predeterminada): tarjeta gris con relleno; el contenido va centrado.
 * - `cartel`: tarjeta gris sin relleno (el contenido ocupa toda la diapositiva).
 * - `cuadricula`: sin fondo ni esquinas redondeadas, para páginas de fichas.
 */
@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-carrusel',
  styleUrl: './carrusel.scss',
  templateUrl: './carrusel.html',
  host: {
    class: 'carrusel-eventos',
    '[class.carrusel-eventos--cartel]': "variante() === 'cartel'",
    '[class.carrusel-eventos--cuadricula]': "variante() === 'cuadricula'",
    role: 'region',
    'aria-roledescription': 'carrusel',
    '[attr.aria-label]': 'descripcion()',
    '(keydown.arrowleft)': 'anterior($event)',
    '(keydown.arrowright)': 'siguiente($event)',
  },
})
export class Carrusel {
  /** Nombre accesible del carrusel, p. ej. "Próximos eventos y actividades". */
  readonly descripcion = input.required<string>();
  /** Palabra para anunciar la posición: "Evento 1 de 3", "Página 1 de 2"… */
  readonly etiqueta = input('Evento');
  readonly variante = input<VarianteCarrusel>('evento');

  protected readonly diapositivas = contentChildren(DiapositivaCarrusel);
  protected readonly total = computed(() => this.diapositivas().length);
  /** Índice visible; vuelve a la primera si cambian las diapositivas (p. ej. al filtrar). */
  protected readonly actual = linkedSignal({ source: this.diapositivas, computation: () => 0 });
  protected readonly idPista = `carrusel-pista-${siguienteId++}`;

  private inicioDeslizamiento: number | null = null;

  protected anterior(evento?: Event): void {
    evento?.preventDefault();
    this.mostrar(this.actual() - 1);
  }

  protected siguiente(evento?: Event): void {
    evento?.preventDefault();
    this.mostrar(this.actual() + 1);
  }

  protected empezarDeslizamiento(evento: PointerEvent): void {
    if (evento.pointerType !== 'mouse') {
      this.inicioDeslizamiento = evento.clientX;
    }
  }

  protected terminarDeslizamiento(evento: PointerEvent): void {
    if (this.inicioDeslizamiento === null) {
      return;
    }
    const recorrido = evento.clientX - this.inicioDeslizamiento;
    this.inicioDeslizamiento = null;
    if (Math.abs(recorrido) > 50) {
      this.mostrar(this.actual() + (recorrido < 0 ? 1 : -1));
    }
  }

  protected cancelarDeslizamiento(): void {
    this.inicioDeslizamiento = null;
  }

  private mostrar(indice: number): void {
    const total = this.total();
    if (total > 0) {
      this.actual.set((indice + total) % total);
    }
  }
}
