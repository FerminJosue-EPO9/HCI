import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Mascota } from '../../models/mascota';

/** Ficha de una mascota del catálogo con el botón "Solicitar Adopción". */
@Component({
  imports: [NgOptimizedImage],
  selector: 'app-ficha-mascota',
  styleUrl: './ficha-mascota.scss',
  templateUrl: './ficha-mascota.html',
})
export class FichaMascota {
  readonly mascota = input.required<Mascota>();
  readonly solicitar = output<Mascota>();

  protected readonly cuidados = ['Esterilizado', 'Desparasitado', 'Rehabilitado'];
}
