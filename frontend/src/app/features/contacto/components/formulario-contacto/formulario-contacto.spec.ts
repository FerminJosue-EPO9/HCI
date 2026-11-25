import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioContacto } from './formulario-contacto';

describe('FormularioContacto', () => {
  let fixture: ComponentFixture<FormularioContacto>;
  let elemento: HTMLElement;

  const escribir = (selector: string, valor: string) => {
    const campo = elemento.querySelector<HTMLInputElement | HTMLSelectElement>(selector)!;
    campo.value = valor;
    // Igual que el navegador: los campos y las listas avisan con "input" y luego "change"
    campo.dispatchEvent(new Event('input'));
    campo.dispatchEvent(new Event('change'));
  };
  const boton = () =>
    elemento.querySelector<HTMLButtonElement>('.formulario-contacto__boton-enviar')!;
  const enviar = async () => {
    elemento.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();
  };

  beforeEach(async () => {
    vi.useFakeTimers();
    fixture = TestBed.createComponent(FormularioContacto);
    elemento = fixture.nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => vi.useRealTimers());

  it('marca como obligatorios los campos con asterisco', () => {
    for (const id of [
      'contacto-nombre',
      'contacto-correo',
      'contacto-asunto',
      'contacto-mensaje',
    ]) {
      expect(elemento.querySelector(`#${id}`)?.hasAttribute('required')).toBe(true);
    }
  });

  it('no envía si faltan datos', async () => {
    await enviar();
    expect(boton().textContent).toContain('Enviar mensaje');
  });

  it('simula el envío: Enviando… → enviado con éxito → Enviar otro mensaje', async () => {
    escribir('#contacto-nombre', 'Ana López');
    escribir('#contacto-correo', 'ana@correo.com');
    escribir('#contacto-asunto', 'adopcion');
    escribir('#contacto-mensaje', 'Quiero adoptar');
    await enviar();
    expect(boton().textContent).toContain('Enviando...');
    expect(boton().disabled).toBe(true);

    await vi.advanceTimersByTimeAsync(900);
    fixture.detectChanges();
    expect(boton().textContent).toContain('Mensaje enviado con éxito');
    expect(boton().classList).toContain('enviado');
    expect(elemento.querySelector('app-mensaje-exito')).not.toBeNull();
    expect(elemento.querySelector<HTMLInputElement>('#contacto-nombre')!.value).toBe('');

    await vi.advanceTimersByTimeAsync(5000);
    fixture.detectChanges();
    expect(boton().textContent).toContain('Enviar otro mensaje');
    expect(boton().disabled).toBe(false);
  });
});
