import { dividirEnGrupos } from './dividir-en-grupos';

describe('dividirEnGrupos', () => {
  it('divide en grupos del tamaño pedido; el último puede quedar incompleto', () => {
    expect(dividirEnGrupos([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('devuelve una lista vacía si no hay elementos', () => {
    expect(dividirEnGrupos([], 12)).toEqual([]);
  });
});
