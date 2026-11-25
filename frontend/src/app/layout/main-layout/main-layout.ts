import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraContacto } from '../barra-contacto/barra-contacto';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

/** Estructura de todas las páginas: encabezado fijo, contenido, barra de contacto flotante y pie. */
@Component({
  imports: [RouterOutlet, Header, Footer, BarraContacto],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
