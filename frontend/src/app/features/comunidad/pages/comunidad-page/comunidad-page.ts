import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  linkedSignal,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink, Scroll } from '@angular/router';
import { filter } from 'rxjs';
import { FichaLlamado } from '../../../../shared/components/ficha-llamado/ficha-llamado';
import { EnlaceWhatsappPipe } from '../../../../shared/pipes/enlace-whatsapp-pipe';
import { CarteleraEventos } from '../../components/cartelera-eventos/cartelera-eventos';
import { Difusion } from '../../components/difusion/difusion';
import { MascotasBuscadas } from '../../components/mascotas-buscadas/mascotas-buscadas';
import { IdPestana, PestanaComunidad } from '../../models/comunidad';

/**
 * Comunidad: portada y pestañas { Cartelera de Eventos | Mascotas Buscadas | Difusión }.
 * La pestaña abierta se guarda en la dirección (#cartelera, #extraviados, #historias), así
 * que un enlace como /comunidad#extraviados abre esa pestaña y baja hasta las pestañas.
 * Cambiar de pestaña con un clic o con el teclado no desplaza la página.
 */
@Component({
  imports: [
    NgOptimizedImage,
    RouterLink,
    CarteleraEventos,
    MascotasBuscadas,
    Difusion,
    FichaLlamado,
    EnlaceWhatsappPipe,
  ],
  selector: 'app-comunidad-page',
  styleUrl: './comunidad-page.scss',
  templateUrl: './comunidad-page.html',
})
export class ComunidadPage {
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);
  private readonly documento = inject(DOCUMENT);

  protected readonly pestanas: readonly PestanaComunidad[] = [
    { id: 'cartelera', icono: 'celebration', etiqueta: 'Cartelera de Eventos' },
    { id: 'extraviados', icono: 'search', etiqueta: 'Mascotas Buscadas' },
    { id: 'historias', icono: 'campaign', etiqueta: 'Difusión' },
  ];
  protected readonly activa = signal<IdPestana>(
    this.pestanaDe(this.ruta.snapshot.fragment) ?? 'cartelera',
  );
  /**
   * Pestañas que ya se abrieron. Cada panel se crea la primera vez que se abre y después solo se
   * oculta, así conserva su estado (página del carrusel, Perros/Gatos) al cambiar de pestaña.
   */
  protected readonly abiertas = linkedSignal<IdPestana, ReadonlySet<IdPestana>>({
    source: this.activa,
    computation: (activa, previo) => new Set([...(previo?.value ?? []), activa]),
  });

  private readonly navegacion = viewChild.required<ElementRef<HTMLElement>>('navegacion');
  private readonly botones = viewChildren<ElementRef<HTMLButtonElement>>('botonPestana');

  constructor() {
    // Enlaces con #pestaña (portada, otras páginas, atrás/adelante)
    this.router.events
      .pipe(
        filter((evento): evento is Scroll => evento instanceof Scroll),
        takeUntilDestroyed(),
      )
      .subscribe((evento) => {
        const pestana = this.pestanaDe(evento.anchor);
        if (!pestana) {
          return;
        }
        this.activa.set(pestana);
        if (evento.scrollBehavior !== 'manual' && !evento.position) {
          // Igual que Desplazamiento: espera a las fuentes para no quedar desfasado al abrir directo.
          (this.documento.fonts?.ready ?? Promise.resolve()).then(() =>
            this.navegacion().nativeElement.scrollIntoView({ behavior: 'smooth' }),
          );
        }
      });
  }

  /** Clic en una pestaña: la muestra y la guarda en la dirección sin desplazar la página. */
  protected elegir(id: IdPestana): void {
    this.activa.set(id);
    this.router.navigate([], {
      relativeTo: this.ruta,
      fragment: id,
      replaceUrl: true,
      scroll: 'manual',
    });
  }

  /** Flechas izquierda/derecha, Inicio y Fin cambian de pestaña (patrón de pestañas WAI-ARIA). */
  protected moverConTeclado(evento: KeyboardEvent, indice: number): void {
    const total = this.pestanas.length;
    const destinos: Record<string, number> = {
      ArrowRight: (indice + 1) % total,
      ArrowLeft: (indice - 1 + total) % total,
      Home: 0,
      End: total - 1,
    };
    const destino = destinos[evento.key];
    if (destino === undefined) {
      return;
    }
    evento.preventDefault();
    this.elegir(this.pestanas[destino].id);
    this.botones()[destino].nativeElement.focus();
  }

  private pestanaDe(fragmento: string | null): IdPestana | undefined {
    return this.pestanas.find((pestana) => pestana.id === fragmento)?.id;
  }
}
