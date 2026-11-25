import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EncabezadoSeccion } from './encabezado-seccion';

@Component({
  imports: [EncabezadoSeccion],
  template: `<app-encabezado-seccion
    id="donaciones"
    etiqueta="Donaciones"
    titulo="Dona de forma segura"
    texto="Usa los datos oficiales."
  />`,
})
class Anfitrion {}

describe('EncabezadoSeccion', () => {
  it('muestra la etiqueta, el título como h2 y el texto, y conserva su id de destino', async () => {
    const fixture = TestBed.createComponent(Anfitrion);
    await fixture.whenStable();
    const encabezado = (fixture.nativeElement as HTMLElement).querySelector('#donaciones')!;
    expect(encabezado.querySelector('.encabezado-seccion__etiqueta')?.textContent).toBe(
      'Donaciones',
    );
    expect(encabezado.querySelector('h2')?.textContent).toBe('Dona de forma segura');
    expect(encabezado.querySelector('p')?.textContent).toBe('Usa los datos oficiales.');
  });
});
