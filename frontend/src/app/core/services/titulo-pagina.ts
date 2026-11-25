import { inject, Service } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Organizacion } from './organizacion';

/**
 * Título de la pestaña: "<título de la ruta> | Patitas Suaves Xalapa".
 * Las rutas sin `title` (Inicio) muestran solo el nombre del sitio.
 */
@Service()
export class TituloPagina extends TitleStrategy {
  private readonly titulo = inject(Title);
  private readonly organizacion = inject(Organizacion);

  override updateTitle(estado: RouterStateSnapshot): void {
    const pagina = this.buildTitle(estado);
    const sitio = this.organizacion.nombre;
    this.titulo.setTitle(pagina ? `${pagina} | ${sitio}` : sitio);
  }
}
