import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TituloPagina } from './titulo-pagina';

@Component({ template: '' })
class PaginaVacia {}

describe('TituloPagina', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: PaginaVacia },
          { path: 'adopciones', title: 'Adopciones', component: PaginaVacia },
        ]),
        { provide: TitleStrategy, useExisting: TituloPagina },
      ],
    });
  });

  it('antepone el título de la ruta al nombre del sitio', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/adopciones');
    expect(TestBed.inject(Title).getTitle()).toBe('Adopciones | Patitas Suaves Xalapa');
  });

  it('muestra solo el nombre del sitio en rutas sin título', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Title).getTitle()).toBe('Patitas Suaves Xalapa');
  });
});
