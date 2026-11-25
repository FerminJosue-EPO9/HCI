import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Ficha compacta horizontal: tarjeta gris con círculo de ícono, título café, texto y un
 * botón blanco a la derecha (en celular todo va centrado y apilado).
 * Se usa en "¿Deseas adoptar…?" y "Forma parte de la comunidad" (Inicio), "¿No cuentas
 * con espacio…?" (Adopciones) y Alianzas (Comunidad).
 */
@Component({
  imports: [RouterLink],
  selector: 'app-ficha-llamado',
  styleUrl: './ficha-llamado.scss',
  templateUrl: './ficha-llamado.html',
})
export class FichaLlamado {
  /** Nombre del ícono de Material Symbols. */
  readonly icono = input.required<string>();
  readonly titulo = input.required<string>();
  readonly texto = input.required<string>();
  readonly textoBoton = input.required<string>();
  /** Ruta interna (`/adopciones`) o, con `externo`, una URL completa. */
  readonly enlace = input.required<string>();
  /** Abre el enlace en otra pestaña (p. ej. WhatsApp). */
  readonly externo = input(false, { transform: booleanAttribute });
}
