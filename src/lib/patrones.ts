export class Nodo{
  valor:any
  evaluado: boolean
  constructor(valor:number){
    this.valor = valor
    this.evaluado = false
  }
  visitado():void{
    this.evaluado = true;
  }
}
export class Patrones{
  matriz: Nodo[][]
  condicion: (nodo:Nodo)=>boolean
  dirs = [
    [1,0],
    [0,1],
    [-1,0],
    [0,-1],
  ]
  constructor(matriz:Nodo[][],condicion:(nodo:Nodo)=>boolean){
    this.matriz=matriz
    this.condicion = condicion;
  }
  imprimeMatriz():void{
    let matriz = this.matriz
    matriz.forEach(r=>{
      console.log(r.reduce((a,b)=>a+" "+b.valor,""))
    })
  }
  evaluarCelda(i:number,j:number,modCelda:(nodoValor:Nodo)=>Nodo){
    let matriz = this.matriz
    if(i<0||j<0||i>matriz.length-1||j>matriz[0].length-1)return
    if(matriz[i][j].evaluado)return
    if(!this.condicion(matriz[i][j])) return
    matriz[i][j] = modCelda(matriz[i][j])
    matriz[i][j].visitado();
    console.log(`${i}-${j}`)
    for(let dir of this.dirs){
      this.evaluarCelda(i+dir[0], j+dir[1], modCelda)
    }
  }
}

