import Cl_mComensal from "../models/Cl_mComensal.js";
import Cl_mRestaurante from "../models/Cl_mRestaurante.js";
export default class Cl_cGestionComensales {
    comensales = [];
    restaurante;
    vista;
    cComensal;
    constructor(vista, controladorComensal) {
        this.vista = vista;
        this.cComensal = controladorComensal;
        this.restaurante = new Cl_mRestaurante();
        this.vista.onNuevoComensal(() => this.procesarNuevoComensal());
        this.cargarDatosIniciales();
        this.actualizarReportes();
    }
    cargarDatosIniciales() {
        const datos = [
            { nombre: "Ana", apellido: "Gil", cedula: "8888", sexo: "F", fechaNac: "2001-06-15", turno: 1 },
            { nombre: "Mery", apellido: "Paz", cedula: "6666", sexo: "F", fechaNac: "2009-07-25", turno: 1 },
            { nombre: "Juan", apellido: "Sanz", cedula: "9999", sexo: "M", fechaNac: "1965-09-20", turno: 1 },
            { nombre: "Paty", apellido: "Ortiz", cedula: "3333", sexo: "F", fechaNac: "1975-05-14", turno: 3 },
            { nombre: "Liz", apellido: "Ramos", cedula: "2222", sexo: "F", fechaNac: "2005-01-03", turno: 1 },
            { nombre: "Raul", apellido: "Méndez", cedula: "5555", sexo: "M", fechaNac: "1995-10-11", turno: 2 },
            { nombre: "Tony", apellido: "Flores", cedula: "7777", sexo: "M", fechaNac: "1964-08-07", turno: 3 },
            { nombre: "Gaby", apellido: "López", cedula: "1111", sexo: "F", fechaNac: "1966-07-19", turno: 1 },
        ];
        for (const d of datos) {
            const comensal = new Cl_mComensal(d);
            this.comensales.push(comensal);
            this.restaurante.procesarComensal(comensal.calcularPagoFinal(), comensal.turno, comensal.calcularCostoBase(), comensal.calcularDescuento() > 0);
        }
    }
    procesarNuevoComensal() {
        this.cComensal.solicitarComensal((comensal) => {
            if (comensal) {
                this.comensales.push(comensal);
                this.restaurante.procesarComensal(comensal.calcularPagoFinal(), comensal.turno, comensal.calcularCostoBase(), comensal.calcularDescuento() > 0);
                this.actualizarReportes();
            }
        });
    }
    actualizarReportes() {
        const total = this.restaurante.totalComensales;
        const totalRecaudado = this.restaurante.totalRecaudado;
        const totalDescuentos = this.restaurante.totalDescuentos;
        const promedio = this.restaurante.promedioPago();
        const porcentajesTurno = [
            { turno: "Desayuno", porcentaje: this.restaurante.porcentajeTurno(this.restaurante.contadorTurno1) },
            { turno: "Almuerzo", porcentaje: this.restaurante.porcentajeTurno(this.restaurante.contadorTurno2) },
            { turno: "Ambos", porcentaje: this.restaurante.porcentajeTurno(this.restaurante.contadorTurno3) },
        ];
        const porcentajesDescuento = [
            { tipo: "Con descuento (3ra edad)", porcentaje: this.restaurante.porcentajeDescuento(this.restaurante.contadorConDescuento) },
            { tipo: "Sin descuento", porcentaje: this.restaurante.porcentajeDescuento(this.restaurante.contadorSinDescuento) },
        ];
        this.vista.reportar({
            totalComensales: total,
            totalRecaudado: totalRecaudado,
            totalDescuentos: totalDescuentos,
            promedioPago: promedio,
            porcentajesTurno,
            porcentajesDescuento,
        });
    }
}
//# sourceMappingURL=Cl_cGestionComensales.js.map