import { Component, input } from '@angular/core';

/**
 * Encabezado centrado de una sección: etiqueta separadora rosa, título negro y texto de párrafo
 * (Adopciones: "Opciones para adoptar" y "¿Qué necesito para poder adoptar?"; Cómo ayudar:
 * "Donaciones"). El espacio hacia el contenido lo pone la página con una clase propia.
 * Puede ser destino de un enlace del submenú (`id`): queda 1rem bajo el encabezado fijo.
 */
@Component({
  selector: 'app-encabezado-seccion',
  styleUrl: './encabezado-seccion.scss',
  template: `
    <span class="encabezado-seccion__etiqueta">{{ etiqueta() }}</span>
    <h2 class="encabezado-seccion__titulo">{{ titulo() }}</h2>
    <p class="encabezado-seccion__texto">{{ texto() }}</p>
  `,
})
export class EncabezadoSeccion {
  readonly etiqueta = input.required<string>();
  readonly titulo = input.required<string>();
  readonly texto = input.required<string>();
}
