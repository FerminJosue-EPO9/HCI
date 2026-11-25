import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MensajeExito } from './mensaje-exito';

@Component({
  imports: [MensajeExito],
  template: '<app-mensaje-exito>¡Gracias, Ana!</app-mensaje-exito>',
})
class Anfitrion {}

describe('MensajeExito', () => {
  it('muestra la palomita y el texto como aviso de estado', async () => {
    const fixture = TestBed.createComponent(Anfitrion);
    await fixture.whenStable();
    const aviso = (fixture.nativeElement as HTMLElement).querySelector('app-mensaje-exito')!;
    expect(aviso.getAttribute('role')).toBe('status');
    expect(aviso.textContent).toContain('check_circle');
    expect(aviso.textContent).toContain('¡Gracias, Ana!');
  });
});
