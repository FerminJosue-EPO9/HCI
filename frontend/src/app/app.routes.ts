import { Routes } from '@angular/router';
import {
  historiaResolver,
  tituloHistoriaResolver,
} from './features/comunidad/services/historia-resolver';
import { MainLayout } from './layout/main-layout/main-layout';

/**
 * Rutas del sitio. Cada página se carga bajo demanda dentro del MainLayout
 * (encabezado, barra de contacto flotante y pie). El `title` se completa con
 * " | Patitas Suaves Xalapa" (ver TituloPagina).
 */
export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/inicio/pages/inicio-page/inicio-page').then((m) => m.InicioPage),
      },
      {
        path: 'adopciones',
        title: 'Adopciones',
        loadComponent: () =>
          import('./features/adopciones/pages/adopciones-page/adopciones-page').then(
            (m) => m.AdopcionesPage,
          ),
      },
      {
        path: 'como-ayudar',
        title: 'Cómo ayudar',
        loadComponent: () =>
          import('./features/como-ayudar/pages/como-ayudar-page/como-ayudar-page').then(
            (m) => m.ComoAyudarPage,
          ),
      },
      {
        path: 'nosotros',
        title: 'Nosotros',
        loadComponent: () =>
          import('./features/nosotros/pages/nosotros-page/nosotros-page').then(
            (m) => m.NosotrosPage,
          ),
      },
      {
        path: 'comunidad',
        title: 'Comunidad',
        loadComponent: () =>
          import('./features/comunidad/pages/comunidad-page/comunidad-page').then(
            (m) => m.ComunidadPage,
          ),
      },
      {
        path: 'comunidad/difusion/:slug',
        title: tituloHistoriaResolver,
        resolve: { historia: historiaResolver },
        loadComponent: () =>
          import('./features/comunidad/pages/historia-page/historia-page').then(
            (m) => m.HistoriaPage,
          ),
      },
      {
        path: 'contacto',
        title: 'Contacto',
        loadComponent: () =>
          import('./features/contacto/pages/contacto-page/contacto-page').then(
            (m) => m.ContactoPage,
          ),
      },
      {
        path: 'privacidad',
        title: 'Políticas de privacidad',
        loadComponent: () =>
          import('./features/legal/pages/privacidad-page/privacidad-page').then(
            (m) => m.PrivacidadPage,
          ),
      },
      {
        path: 'terminos',
        title: 'Términos de uso',
        loadComponent: () =>
          import('./features/legal/pages/terminos-page/terminos-page').then((m) => m.TerminosPage),
      },
      { path: '**', redirectTo: '' },
    ],
  },
];
