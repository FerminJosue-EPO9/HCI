import { TestBed } from '@angular/core/testing';
import { CatalogoAdopcion } from './catalogo-adopcion';

describe('CatalogoAdopcion', () => {
  let catalogo: CatalogoAdopcion;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CatalogoAdopcion] });
    catalogo = TestBed.inject(CatalogoAdopcion);
  });

  const nombres = () => catalogo.visibles().map((mascota) => mascota.nombre);

  it('muestra todas las mascotas sin filtros', () => {
    expect(nombres()).toEqual(['Rocky', 'Mía', 'Boby', 'Chispa', 'Duque', 'Pelusa']);
    expect(catalogo.resumen()).toBe('Mostrando 6 peludos listos para adopción');
  });

  it('combina los filtros de especie, tamaño y etapa', () => {
    catalogo.seleccionar('especie', 'perro');
    catalogo.seleccionar('tamano', 'mediano');
    expect(nombres()).toEqual(['Rocky', 'Chispa']);

    catalogo.seleccionar('etapa', 'cachorro');
    expect(nombres()).toEqual(['Chispa']);
    expect(catalogo.resumen()).toBe('Mostrando 1 peludo listo para adopción');
  });

  it('restablece todos los filtros', () => {
    catalogo.seleccionar('especie', 'gato');
    catalogo.restablecer();
    expect(catalogo.filtros()).toEqual({ especie: 'todos', tamano: 'todos', etapa: 'todos' });
    expect(nombres().length).toBe(6);
  });
});
