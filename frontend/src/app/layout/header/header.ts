import { BreakpointObserver } from '@angular/cdk/layout';
import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { EnlaceNavegacion } from '../../core/models/enlace-navegacion';
import { Navegacion } from '../../core/services/navegacion';

/**
 * Encabezado fijo con dos diseños:
 * - Computadoras (desde lg): barra completa. Las páginas con secciones muestran una flechita y
 *   abren su submenú al pasar el ratón o al llegar con el teclado; se cierra al salir, al elegir
 *   una opción o con Escape.
 * - Celulares y tabletas: un botón abre el menú desplegable (cada página con su letrero), que se
 *   cierra al elegir una opción, al tocar fuera, con Escape o al ensanchar la ventana hasta
 *   tamaño de computadora.
 */
@Component({
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
  host: {
    '(document:click)': 'cerrarAlTocarFuera($event)',
    '(document:keydown.escape)': 'cerrarConEscape()',
  },
})
export class Header {
  protected readonly paginas = inject(Navegacion).paginas;
  protected readonly menuAbierto = signal(false);
  /** Ruta de la página cuyo submenú está abierto (solo se ve en computadoras). */
  protected readonly submenuAbierto = signal<string | null>(null);

  private readonly menu = viewChild.required<ElementRef<HTMLElement>>('menu');
  private readonly botonMenu = viewChild.required<ElementRef<HTMLButtonElement>>('botonMenu');

  constructor() {
    inject(BreakpointObserver)
      .observe('(min-width: 64rem)')
      .pipe(takeUntilDestroyed())
      .subscribe(({ matches }) => {
        if (matches) {
          this.menuAbierto.set(false);
        }
      });
  }

  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  protected abrirSubmenu(pagina: EnlaceNavegacion): void {
    this.submenuAbierto.set(pagina.secciones ? pagina.ruta : null);
  }

  protected cerrarSubmenu(): void {
    this.submenuAbierto.set(null);
  }

  /** El foco salió de la página y de su submenú (Tab hacia otro lado). */
  protected cerrarAlSalirDelFoco(evento: FocusEvent): void {
    const elemento = evento.currentTarget as HTMLElement;
    if (!elemento.contains(evento.relatedTarget as Node | null)) {
      this.cerrarSubmenu();
    }
  }

  /** Escape dentro de un submenú: lo cierra y deja el foco en el enlace de su página. */
  protected volverAlEnlace(enlace: HTMLAnchorElement): void {
    enlace.focus();
    this.cerrarSubmenu();
  }

  /** Cualquier enlace o "Ingresar" del menú lo cierra (y cierra el submenú). */
  protected cerrarAlElegir(evento: MouseEvent): void {
    if ((evento.target as Element).closest('a, button')) {
      this.menuAbierto.set(false);
      this.cerrarSubmenu();
    }
  }

  protected cerrarAlTocarFuera(evento: MouseEvent): void {
    const objetivo = evento.target as Node;
    if (
      this.menuAbierto() &&
      !this.menu().nativeElement.contains(objetivo) &&
      !this.botonMenu().nativeElement.contains(objetivo)
    ) {
      this.menuAbierto.set(false);
    }
  }

  protected cerrarConEscape(): void {
    this.cerrarSubmenu();
    if (this.menuAbierto()) {
      this.menuAbierto.set(false);
      this.botonMenu().nativeElement.focus();
    }
  }
}
