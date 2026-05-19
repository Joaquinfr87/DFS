export class TresEnRaya {
  constructor(filas, columnas, condicion) {
    this.condicion = condicion;
    this.matriz = this.crearMatriz(filas, columnas);
    this.evaluado = null;
  }

  crearMatriz(filas, columnas) {
    return Array.from({ length: filas }, () => Array(columnas).fill(""));
  }

  crearEvaluarEnSentido(n, m) {
    const self = this;
    return function evaluar(i, j) {
      const mat = self.matriz;
      if (i < 0 || j < 0 || i > mat.length - 1 || j > mat[0].length - 1)
        return 0;
      if (mat[i][j] !== self.evaluado) return 0;
      return 1 + evaluar(i + n, j + m);
    };
  }

  evaluarEnDireccion(i, j, n, m) {
    const sentido = this.crearEvaluarEnSentido(n, m);
    const contrario = this.crearEvaluarEnSentido(-n, -m);
    return sentido(i, j) + contrario(i, j) - 1;
  }

  evaluarCelda(i, j) {
    if (this.evaluarEnDireccion(i, j, 0, 1) >= this.condicion) return true;
    if (this.evaluarEnDireccion(i, j, 1, 1) >= this.condicion) return true;
    if (this.evaluarEnDireccion(i, j, 1, 0) >= this.condicion) return true;
    if (this.evaluarEnDireccion(i, j, -1, 1) >= this.condicion) return true;
    return false;
  }

  evaluarJugador(jug) {
    return (i, j) => {
      this.evaluado = jug;
      return this.evaluarCelda(i, j);
    };
  }
}
