export default class Cl_mRestaurante {
    _totalComensales = 0;
    _totalRecaudado = 0;
    _totalDescuentos = 0;
    _contadorTurno1 = 0;
    _contadorTurno2 = 0;
    _contadorTurno3 = 0;
    _contadorConDescuento = 0;
    _contadorSinDescuento = 0;
    procesarComensal(pagoFinal, turno, costoBase, tieneDescuento) {
        this._totalComensales++;
        this._totalRecaudado += pagoFinal;
        this._totalDescuentos += tieneDescuento ? costoBase * 0.5 : 0;
        if (turno === 1)
            this._contadorTurno1++;
        else if (turno === 2)
            this._contadorTurno2++;
        else if (turno === 3)
            this._contadorTurno3++;
        if (tieneDescuento)
            this._contadorConDescuento++;
        else
            this._contadorSinDescuento++;
    }
    get totalComensales() { return this._totalComensales; }
    get totalRecaudado() { return this._totalRecaudado; }
    get totalDescuentos() { return this._totalDescuentos; }
    get contadorTurno1() { return this._contadorTurno1; }
    get contadorTurno2() { return this._contadorTurno2; }
    get contadorTurno3() { return this._contadorTurno3; }
    get contadorConDescuento() { return this._contadorConDescuento; }
    get contadorSinDescuento() { return this._contadorSinDescuento; }
    promedioPago() {
        if (this.totalComensales === 0) {
            return 0;
        }
        else {
            return this.totalRecaudado / this.totalComensales;
        }
    }
    porcentajeTurno(contador) {
        if (this.totalComensales === 0) {
            return 0;
        }
        else {
            return (contador * 100) / this.totalComensales;
        }
    }
    porcentajeDescuento(contador) {
        if (this.totalComensales === 0) {
            return 0;
        }
        else {
            return (contador * 100) / this.totalComensales;
        }
    }
}
//# sourceMappingURL=Cl_mRestaurante.js.map