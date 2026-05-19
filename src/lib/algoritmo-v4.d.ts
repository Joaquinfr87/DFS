export class TresEnRaya {
  condicion: number
  matriz: string[][]
  evaluado: string | null
  constructor(filas: number, columnas: number, condicion: number): TresEnRaya
  crearMatriz(filas: number, columnas: number): string[][]
  crearEvaluarEnSentido(n: number, m: number): (i: number, j: number) => number
  evaluarEnDireccion(i: number, j: number, n: number, m: number): number
  evaluarCelda(i: number, j: number): boolean
  evaluarJugador(jug: string): (i: number, j: number) => boolean
}
