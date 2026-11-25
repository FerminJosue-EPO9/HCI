import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MascotasBuscadas } from './mascotas-buscadas';

describe('MascotasBuscadas', () => {
  let fixture: ComponentFixture<MascotasBuscadas>;
  let elemento: HTMLElement;

  const nombres = () =>
    [...elemento.querySelectorAll('.extraviados__subtitulo')].map((h) => h.textContent?.trim());
  const especies = () => [...elemento.querySelectorAll<HTMLButtonElement>('.extraviados__especie')];

  beforeEach(async () => {
    fixture = TestBed.createComponent(MascotasBuscadas);
    elemento = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('empieza mostrando solo perros, en una página de 12 fichas', () => {
    expect(especies()[0].classList).toContain('active');
    expect(nombres().length).toBe(12);
    expect(new Set(nombres())).toEqual(new Set(['“Canelo”']));
    expect(elemento.querySelectorAll('.carrusel-eventos__diapositiva').length).toBe(1);
  });

  it('muestra solo gatos al elegir "Gatos"', async () => {
    especies()[1].click();
    await fixture.whenStable();
    expect(especies()[1].getAttribute('aria-pressed')).toBe('true');
    expect(new Set(nombres())).toEqual(new Set(['“Misi”']));
  });
});
