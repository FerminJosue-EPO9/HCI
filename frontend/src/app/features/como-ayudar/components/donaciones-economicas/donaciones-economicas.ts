import { Clipboard } from '@angular/cdk/clipboard';
import { NgOptimizedImage } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EncabezadoSeccion } from '../../../../shared/components/encabezado-seccion/encabezado-seccion';
import { EnlaceWhatsappPipe } from '../../../../shared/pipes/enlace-whatsapp-pipe';

/**
 * Donaciones económicas: portada, datos bancarios (con botón para copiar la CLABE) y
 * confirmación por WhatsApp.
 */
@Component({
  imports: [NgOptimizedImage, RouterLink, EncabezadoSeccion, EnlaceWhatsappPipe],
  selector: 'app-donaciones-economicas',
  styleUrl: './donaciones-economicas.scss',
  templateUrl: './donaciones-economicas.html',
})
export class DonacionesEconomicas {
  private readonly portapapeles = inject(Clipboard);

  /** CLABE tal como se muestra y tal como se copia. */
  protected readonly clabe = { visible: '012 840 01589412948 2', digitos: '012840015894129482' };
  protected readonly clabeCopiada = signal(false);
  private temporizador?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.temporizador));
  }

  /** Copia la CLABE y muestra "¡Copiado!" durante 2.5 s. */
  protected copiarClabe(): void {
    if (this.portapapeles.copy(this.clabe.digitos)) {
      this.clabeCopiada.set(true);
      clearTimeout(this.temporizador);
      this.temporizador = setTimeout(() => this.clabeCopiada.set(false), 2500);
    }
  }
}
