import { TestBed } from '@angular/core/testing';
import { Organizacion } from './organizacion';

describe('Organizacion', () => {
  let organizacion: Organizacion;

  beforeEach(() => {
    organizacion = TestBed.inject(Organizacion);
  });

  it('arma el enlace de WhatsApp sin mensaje', () => {
    expect(organizacion.enlaceWhatsapp()).toBe('https://wa.me/529711856342');
  });

  it('codifica el mensaje del enlace de WhatsApp', () => {
    expect(organizacion.enlaceWhatsapp('Hola, quiero adoptar')).toBe(
      'https://wa.me/529711856342?text=Hola%2C%20quiero%20adoptar',
    );
  });
});
