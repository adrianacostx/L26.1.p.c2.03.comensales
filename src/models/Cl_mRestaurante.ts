export default class Cl_mRestaurante {
  private _totalComensales: number = 0;
  private _totalRecaudado: number = 0;
  private _totalDescuentos: number = 0;
  private _contadorTurno1: number = 0;
  private _contadorTurno2: number = 0;
  private _contadorTurno3: number = 0;
  private _contadorConDescuento: number = 0;
  private _contadorSinDescuento: number = 0;

  procesarComensal(pagoFinal: number, turno: number, costoBase: number, tieneDescuento: boolean): void {
    this._totalComensales++;
    this._totalRecaudado += pagoFinal;
    this._totalDescuentos += tieneDescuento ? costoBase * 0.5 : 0;
    
    if (turno === 1) this._contadorTurno1++;
    else if (turno === 2) this._contadorTurno2++;
    else if (turno === 3) this._contadorTurno3++;
    
    if (tieneDescuento) this._contadorConDescuento++;
    else this._contadorSinDescuento++;
  }

  get totalComensales() { return this._totalComensales; }
  get totalRecaudado() { return this._totalRecaudado; }
  get totalDescuentos() { return this._totalDescuentos; }
  get contadorTurno1() { return this._contadorTurno1; }
  get contadorTurno2() { return this._contadorTurno2; }
  get contadorTurno3() { return this._contadorTurno3; }
  get contadorConDescuento() { return this._contadorConDescuento; }
  get contadorSinDescuento() { return this._contadorSinDescuento; }

  promedioPago(): number {
  if (this.totalComensales === 0) {
    return 0;
  } else {
    return this.totalRecaudado / this.totalComensales;
  }
}
  
  porcentajeTurno(contador: number): number {
  if (this.totalComensales === 0) {
    return 0;
  } else {
    return (contador * 100) / this.totalComensales;
  }
}
  
  porcentajeDescuento(contador: number): number {
  if (this.totalComensales === 0) {
    return 0;
  } else {
    return (contador * 100) / this.totalComensales;
  }
}
}