import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sagas } from './sagas/sagas';
import { Frutas } from './frutas/frutas';
import { Arcos } from './arcos/arcos';
import { Capitulos } from './capitulos/capitulos';
import { Personajes } from './personajes/personajes';
import { Barcos } from './barcos/barcos';

export const routes: Routes = [
    {path: '', component: Home}, // ruta principal
    {path: 'sagas', component: Sagas},// ruta para ir a sagas
    {path: 'frutas', component: Frutas}, // ruta para ir a frutas
    {path: 'arcos', component: Arcos}, // ruta para ir a arcos
    {path: 'capitulos', component: Capitulos}, // ruta para ir a capitulos
    {path: 'personajes', component: Personajes}, // ruta para ir a personajes
    {path: 'barcos', component: Barcos}, // ruta para ir a barcos
];