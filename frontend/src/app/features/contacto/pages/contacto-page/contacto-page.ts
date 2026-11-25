import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Organizacion } from '../../../../core/services/organizacion';
import { FormularioContacto } from '../../components/formulario-contacto/formulario-contacto';

/** Contacto: portada, formulario con mapa y redes sociales. */
@Component({
  imports: [NgOptimizedImage, RouterLink, FormularioContacto],
  selector: 'app-contacto-page',
  styleUrl: './contacto-page.scss',
  templateUrl: './contacto-page.html',
})
export class ContactoPage {
  protected readonly organizacion = inject(Organizacion);
}
