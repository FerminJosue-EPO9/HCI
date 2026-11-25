import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiapositivaCarrusel } from '../../directives/diapositiva-carrusel';
import { Carrusel } from './carrusel';

@Component({
  imports: [Carrusel, DiapositivaCarrusel],
  template: `
    <app-carrusel descripcion="Eventos de prueba">
      @for (titulo of titulos(); track titulo) {
        <p *appDiapositivaCarrusel>{{ titulo }}</p>
      }
    </app-carrusel>
  `,
})
class Anfitrion {
  readonly titulos = signal(['Uno', 'Dos', 'Tres']);
}

describe('Carrusel', () => {
  let fixture: ComponentFixture<Anfitrion>;
  let elemento: HTMLElement;

  const diapositivas = () =>
    Array.from(elemento.querySelectorAll<HTMLElement>('.carrusel-eventos__diapositiva'));
  const visible = () => diapositivas().findIndex((d) => d.getAttribute('aria-hidden') === 'false');
  const estado = () => elemento.querySelector('.carrusel-eventos__estado')?.textContent?.trim();
  const clic = async (selector: string) => {
    elemento.querySelector<HTMLButtonElement>(selector)!.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(Anfitrion);
    elemento = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('muestra solo la primera diapositiva y anuncia su posición', () => {
    expect(diapositivas().length).toBe(3);
    expect(visible()).toBe(0);
    expect(estado()).toBe('Evento 1 de 3');
    expect(diapositivas()[0].getAttribute('aria-label')).toBe('Evento 1 de 3');
  });

  it('avanza y retrocede con las flechas, dando la vuelta en los extremos', async () => {
    await clic('.carrusel-eventos__flecha-anterior');
    expect(visible()).toBe(2);
    await clic('.carrusel-eventos__flecha-siguiente');
    await clic('.carrusel-eventos__flecha-siguiente');
    expect(visible()).toBe(1);
    expect(estado()).toBe('Evento 2 de 3');
  });

  it('cambia con las teclas de flecha', async () => {
    const carrusel = elemento.querySelector('app-carrusel')!;
    carrusel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(visible()).toBe(1);
  });

  it('oculta las flechas y vuelve al inicio si queda una sola diapositiva', async () => {
    await clic('.carrusel-eventos__flecha-siguiente');
    fixture.componentInstance.titulos.set(['Uno']);
    await fixture.whenStable();
    const flechas = elemento.querySelectorAll<HTMLButtonElement>('.carrusel-eventos__flecha');
    expect([...flechas].every((flecha) => flecha.hidden)).toBe(true);
    expect(visible()).toBe(0);
  });
});
