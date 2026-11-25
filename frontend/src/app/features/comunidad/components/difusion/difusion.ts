import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Historias } from '../../services/historias';

/** Pestaña "Difusión": historias y testimonios de la comunidad. */
@Component({
  imports: [NgOptimizedImage, RouterLink],
  selector: 'app-difusion',
  styleUrl: './difusion.scss',
  templateUrl: './difusion.html',
})
export class Difusion {
  protected readonly historias = inject(Historias).lista;
}
