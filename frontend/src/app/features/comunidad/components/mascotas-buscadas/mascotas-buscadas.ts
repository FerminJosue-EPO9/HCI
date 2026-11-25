import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Carrusel } from '../../../../shared/components/carrusel/carrusel';
import { DiapositivaCarrusel } from '../../../../shared/directives/diapositiva-carrusel';
import { EnlaceWhatsappPipe } from '../../../../shared/pipes/enlace-whatsapp-pipe';
import { dividirEnGrupos } from '../../../../shared/utils/dividir-en-grupos';
import { MascotaBuscada } from '../../models/comunidad';
import { MascotasExtraviadas } from '../../services/mascotas-extraviadas';

/** Fichas por página del carrusel: 3 columnas × 4 filas. */
const FICHAS_POR_PAGINA = 12;

/**
 * Pestaña "Mascotas Buscadas": selector Perros | Gatos y el historial de fichas,
 * en páginas de 12 que se recorren con las flechas del carrusel.
 */
@Component({
  imports: [NgOptimizedImage, Carrusel, DiapositivaCarrusel, EnlaceWhatsappPipe],
  selector: 'app-mascotas-buscadas',
  styleUrl: './mascotas-buscadas.scss',
  templateUrl: './mascotas-buscadas.html',
})
export class MascotasBuscadas {
  private readonly mascotas = inject(MascotasExtraviadas).lista;

  protected readonly especies = [
    { valor: 'perro', etiqueta: 'Perros' },
    { valor: 'gato', etiqueta: 'Gatos' },
  ] as const;
  protected readonly especie = signal<MascotaBuscada['especie']>('perro');

  protected readonly paginas = computed(() =>
    dividirEnGrupos(
      this.mascotas.filter((mascota) => mascota.especie === this.especie()),
      FICHAS_POR_PAGINA,
    ),
  );
}
