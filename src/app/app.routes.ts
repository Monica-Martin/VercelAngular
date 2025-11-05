import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { CatalogoHW } from './catalogo-hw/catalogo-hw';
export const routes: Routes = [
    { path: '', component: Inicio },           
    { path: 'catalogo', component: CatalogoHW }
];
