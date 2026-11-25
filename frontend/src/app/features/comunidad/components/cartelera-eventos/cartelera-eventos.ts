import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Carrusel } from '../../../../shared/components/carrusel/carrusel';
import { DiapositivaCarrusel } from '../../../../shared/directives/diapositiva-carrusel';
import { EnlaceWhatsappPipe } from '../../../../shared/pipes/enlace-whatsapp-pipe';
import { Cartelera } from '../../services/cartelera';

/** Pestaña "Cartelera de Eventos": carrusel con los eventos destacados. */
@Component({
  imports: [NgOptimizedImage, Carrusel, DiapositivaCarrusel, EnlaceWhatsappPipe],
  selector: 'app-cartelera-eventos',
  styleUrl: './cartelera-eventos.scss',
  templateUrl: './cartelera-eventos.html',
})
export class CarteleraEventos {
  protected readonly eventos = inject(Cartelera).eventos;
}
