import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { CatalogoHW } from './catalogo-hw/catalogo-hw';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter([
      { path: '', component: Inicio},
      { path: 'catalogo', component: CatalogoHW } 
    ])
  ]
};
