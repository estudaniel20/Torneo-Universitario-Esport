import { iTorneo } from "../interfaces/iTorneo.js";

export default class vTorneoBootstrap implements iTorneo {
  private btNuevaInscripcion: HTMLButtonElement;
  private tbInscripciones: HTMLElement;
  private lblPozoTotal: HTMLElement;
  private lblPorcentajeEscuadra: HTMLElement;
  private lblPorcentajeCoach: HTMLElement;
  private lblTotalEstaciones: HTMLElement;

  constructor() {
    this.btNuevaInscripcion = document.getElementById("body_btNuevaInscripcion") as HTMLButtonElement;
    this.tbInscripciones = document.getElementById("body_tbInscripciones") as HTMLElement;
    this.lblPozoTotal = document.getElementById("body_lblPozoTotal") as HTMLElement;
    this.lblPorcentajeEscuadra = document.getElementById("body_lblPorcentajeEscuadra") as HTMLElement;
    this.lblPorcentajeCoach = document.getElementById("body_lblPorcentajeCoach") as HTMLElement;
    this.lblTotalEstaciones = document.getElementById("body_lblTotalEstaciones") as HTMLElement;
  }

  onNuevaInscripcion(callback: () => void): void {
    this.btNuevaInscripcion.onclick = callback;
  }

  reportar({
    nombre,
    montoPagar,
    cuposSala,
    pozoTotal,
    porcentajeEscuadra,
    porcentajeEscuadrasConCoach,
    totalEstaciones,
  }: {
    nombre: string;
    montoPagar: number;
    cuposSala: number;
    pozoTotal: number;
    porcentajeEscuadra: number;
    porcentajeEscuadrasConCoach: number;
    totalEstaciones: number;
  }): void {
    // Agregar fila a la tabla de inscripciones
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${nombre}</td>
      <td class="text-end">$${montoPagar.toFixed(2)}</td>
      <td class="text-end">${cuposSala}</td>
    `;
    this.tbInscripciones.appendChild(fila);

    // Actualizar resumen
    this.lblPozoTotal.innerHTML = `$${pozoTotal.toFixed(2)}`;
    this.lblPorcentajeEscuadra.innerHTML = `${porcentajeEscuadra.toFixed(2)}%`;
    if (this.lblPorcentajeCoach) {
      this.lblPorcentajeCoach.innerHTML = `${porcentajeEscuadrasConCoach.toFixed(2)}%`;
    }
    this.lblTotalEstaciones.innerHTML = `${totalEstaciones}`;
  }
}