import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carrusel } from '../../../../shared/components/carrusel/carrusel';
import { FichaLlamado } from '../../../../shared/components/ficha-llamado/ficha-llamado';
import { DiapositivaCarrusel } from '../../../../shared/directives/diapositiva-carrusel';
import { EnlaceWhatsappPipe } from '../../../../shared/pipes/enlace-whatsapp-pipe';
import { CifraImpacto, MascotaDestacada } from '../../models/mascota-destacada';

/** Página de inicio: portada, mascotas destacadas, eventos y llamado a la comunidad. */
@Component({
  imports: [
    NgOptimizedImage,
    RouterLink,
    Carrusel,
    DiapositivaCarrusel,
    FichaLlamado,
    EnlaceWhatsappPipe,
  ],
  selector: 'app-inicio-page',
  styleUrl: './inicio-page.scss',
  templateUrl: './inicio-page.html',
})
export class InicioPage {
  protected readonly cifras: readonly CifraImpacto[] = [
    { valor: '+500', descripcion: 'Vidas salvadas y rehabilitadas' },
    { valor: '100%', descripcion: 'Casos críticos con seguimiento médico' },
    { valor: '+50k', descripcion: 'Seguidores en la comunidad digital' },
  ];

  protected readonly mascotas: readonly MascotaDestacada[] = [
    {
      nombre: 'Canelo',
      edad: '2 Años',
      descripcion: 'Noble, juguetón y sociable con niños. Rescatado de la vía pública, hoy...',
      imagen: 'assets/images/mascotas/canelo.png',
    },
    {
      nombre: 'Luna',
      edad: '6 Meses',
      descripcion: 'Curiosa, ronroneadora e ideal para departamento. Convive...',
      imagen: 'assets/images/mascotas/luna.png',
    },
    {
      nombre: 'Max',
      edad: '3 Años',
      descripcion: 'Rescatado con fractura múltiple de fémur. Tras cirugía ortopédica y...',
      imagen: 'assets/images/mascotas/max.png',
    },
    {
      nombre: 'Bella',
      edad: '8 Años',
      descripcion: 'Tranquila, dormilona y de corazón enorme. Perfecta compañía para...',
      imagen: 'assets/images/mascotas/bella.png',
    },
  ];
}
