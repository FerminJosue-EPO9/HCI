import { Clipboard } from '@angular/cdk/clipboard';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DonacionesEconomicas } from './donaciones-economicas';

describe('DonacionesEconomicas', () => {
  let fixture: ComponentFixture<DonacionesEconomicas>;
  let elemento: HTMLElement;
  const copiar = vi.fn(() => true);

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [DonacionesEconomicas],
      providers: [provideRouter([]), { provide: Clipboard, useValue: { copy: copiar } }],
    }).compileComponents();
    fixture = TestBed.createComponent(DonacionesEconomicas);
    elemento = fixture.nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => vi.useRealTimers());

  it('presenta los métodos de donación con el encabezado "Donaciones"', () => {
    const encabezado = elemento.querySelector('#donaciones')!;
    expect(encabezado.querySelector('.encabezado-seccion__etiqueta')?.textContent).toBe(
      'Donaciones',
    );
    expect(elemento.querySelector('.donaciones-economicas__monto')).toBeNull();
  });

  it('copia la CLABE sin espacios y avisa durante 2.5 s', () => {
    const boton = elemento.querySelector<HTMLButtonElement>('.donaciones-economicas__boton-5')!;
    boton.click();
    fixture.detectChanges();
    expect(copiar).toHaveBeenCalledWith('012840015894129482');
    expect(boton.textContent).toContain('¡Copiado!');

    vi.advanceTimersByTime(2500);
    fixture.detectChanges();
    expect(boton.textContent).toContain('Copiar');
  });
});
