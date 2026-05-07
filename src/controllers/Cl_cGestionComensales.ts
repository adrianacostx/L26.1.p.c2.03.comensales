import Cl_mComensal from "../models/Cl_mComensal.js";
import { I_vGestionComensales } from "../interfaces/I_vGestionComensales.js";
import Cl_cComensal from "./Cl_cComensal.js";
import Cl_mRestaurante from "../models/Cl_mRestaurante.js";

export default class Cl_cGestionComensales {
  private comensales: Cl_mComensal[] = [];
  private restaurante: Cl_mRestaurante;
  private vista: I_vGestionComensales;
  private cComensal: Cl_cComensal;

  constructor(vista: I_vGestionComensales, controladorComensal: Cl_cComensal) {
    this.vista = vista;
    this.cComensal = controladorComensal;
    this.restaurante = new Cl_mRestaurante();
    this.vista.onNuevoComensal(() => this.procesarNuevoComensal());
    this.cargarDatosIniciales();
    this.actualizarReportes();
  }

  private cargarDatosIniciales(): void {
    const datos = [
      { nombre: "Ana", apellido: "Gil", cedula: "8888", sexo: "F" as const, fechaNac: "2001-06-15", turno: 1 as const },
      { nombre: "Mery", apellido: "Paz", cedula: "6666", sexo: "F" as const, fechaNac: "2009-07-25", turno: 1 as const },
      { nombre: "Juan", apellido: "Sanz", cedula: "9999", sexo: "M" as const, fechaNac: "1965-09-20", turno: 1 as const },
      { nombre: "Paty", apellido: "Ortiz", cedula: "3333", sexo: "F" as const, fechaNac: "1975-05-14", turno: 3 as const },
      { nombre: "Liz", apellido: "Ramos", cedula: "2222", sexo: "F" as const, fechaNac: "2005-01-03", turno: 1 as const },
      { nombre: "Raul", apellido: "Méndez", cedula: "5555", sexo: "M" as const, fechaNac: "1995-10-11", turno: 2 as const },
      { nombre: "Tony", apellido: "Flores", cedula: "7777", sexo: "M" as const, fechaNac: "1964-08-07", turno: 3 as const },
      { nombre: "Gaby", apellido: "López", cedula: "1111", sexo: "F" as const, fechaNac: "1966-07-19", turno: 1 as const },
    ];
    
    for (const d of datos) {
      const comensal = new Cl_mComensal(d);
      this.comensales.push(comensal);
      this.restaurante.procesarComensal(
        comensal.calcularPagoFinal(),
        comensal.turno,
        comensal.calcularCostoBase(),
        comensal.calcularDescuento() > 0
      );
    }
  }

  private procesarNuevoComensal(): void {
    this.cComensal.solicitarComensal((comensal) => {
      if (comensal) {
        this.comensales.push(comensal);
        this.restaurante.procesarComensal(
          comensal.calcularPagoFinal(),
          comensal.turno,
          comensal.calcularCostoBase(),
          comensal.calcularDescuento() > 0
        );
        this.actualizarReportes();
      }
    });
  }

  private actualizarReportes(): void {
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