import { Service } from '@angular/core';
import { EnlaceNavegacion } from '../models/enlace-navegacion';

/**
 * Páginas principales del sitio, en el orden en que aparecen en el menú y en el pie, con su
 * letrero del menú de celular y su submenú de computadora. Cada `fragmento` es el id de un
 * elemento de la página (con `@include destino-de-ancla` para quedar bajo el encabezado fijo).
 */
@Service()
export class Navegacion {
  readonly paginas: readonly EnlaceNavegacion[] = [
    { etiqueta: 'Inicio', ruta: '/', exacta: true, descripcion: 'Menú general' },
    {
      etiqueta: 'Adopciones',
      ruta: '/adopciones',
      descripcion: 'Pasos para adoptar y Opciones disponibles',
      secciones: [
        { etiqueta: 'Opciones para adoptar', fragmento: 'opciones-adopcion' },
        { etiqueta: '¿Qué necesito para poder adoptar?', fragmento: 'proceso-adopcion' },
      ],
    },
    {
      etiqueta: 'Comunidad',
      ruta: '/comunidad',
      descripcion: 'Mascotas perdidas, eventos y noticias generales',
      // Los fragmentos de Comunidad abren su pestaña (ver ComunidadPage).
      secciones: [
        { etiqueta: 'Cartelera de eventos', fragmento: 'cartelera' },
        { etiqueta: 'Mascotas buscadas', fragmento: 'extraviados' },
        { etiqueta: 'Difusión', fragmento: 'historias' },
      ],
    },
    {
      etiqueta: 'Cómo ayudar',
      ruta: '/como-ayudar',
      descripcion: 'Donaciones, apoyo o participación voluntaria',
      secciones: [
        { etiqueta: 'Donaciones', fragmento: 'donaciones' },
        { etiqueta: 'Apoyos en especie', fragmento: 'donaciones-especie' },
        { etiqueta: 'Registrarse como voluntario', fragmento: 'registro-voluntario' },
      ],
    },
    {
      etiqueta: 'Nosotros',
      ruta: '/nosotros',
      descripcion: 'Quiénes somos y nuestros objetivos',
      secciones: [
        { etiqueta: 'Historia', fragmento: 'historia' },
        { etiqueta: 'Misión y Visión', fragmento: 'mision-vision' },
      ],
    },
    {
      etiqueta: 'Contacto',
      ruta: '/contacto',
      descripcion: 'Redes sociales y centros de apoyo',
      secciones: [
        { etiqueta: 'Envíanos un mensaje', fragmento: 'contacto-formulario' },
        { etiqueta: 'Ubicación', fragmento: 'ubicacion' },
        { etiqueta: 'Redes Sociales', fragmento: 'redes-sociales' },
      ],
    },
  ];
}
