import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
} from '@angular/router';
import { routes } from './app.routes';
import { Desplazamiento } from './core/services/desplazamiento';
import { TituloPagina } from './core/services/titulo-pagina';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      // El router solo emite los eventos de desplazamiento; los atiende el servicio Desplazamiento.
      withInMemoryScrolling({ scrollPositionRestoration: 'disabled', anchorScrolling: 'disabled' }),
      // Elegir otra vez la misma sección del submenú (misma dirección) vuelve a desplazar hasta ella.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
    ),
    { provide: TitleStrategy, useExisting: TituloPagina },
    provideAppInitializer(() => inject(Desplazamiento).iniciar()),
  ],
};
