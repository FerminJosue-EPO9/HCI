/** Divide una lista en grupos consecutivos de `tamano` elementos (el último puede quedar incompleto). */
export function dividirEnGrupos<T>(lista: readonly T[], tamano: number): T[][] {
  const grupos: T[][] = [];
  for (let inicio = 0; inicio < lista.length; inicio += tamano) {
    grupos.push(lista.slice(inicio, inicio + tamano));
  }
  return grupos;
}
