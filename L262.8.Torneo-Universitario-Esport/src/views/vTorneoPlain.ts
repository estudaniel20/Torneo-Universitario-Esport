import { iTorneo } from "../interfaces/iTorneo.js";

export default class vTorneoPlain implements iTorneo {
  private vista: HTMLElement | null;
  private btNuevaInscripcion: HTMLButtonElement;
  private listaInscripciones: HTMLElement;
  private lblPozoTotal: HTMLElement;
  private lblPorcentajeEscuadra: HTMLElement;
  private lblPorcentajeCoach: HTMLElement;
  private lblTotalEstaciones: HTMLElement;

  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevaInscripcion = document.getElementById("body_btNuevaInscripcion") as HTMLButtonElement;
    this.listaInscripciones = document.getElementById("body_listaInscripciones") as HTMLElement;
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
    // Agregar línea de inscripción procesada
    const item = document.createElement("div");
    item.innerHTML = `${nombre}: <strong>$${montoPagar.toFixed(2)}</strong> — Estaciones: <strong>${cuposSala}</strong>`;
    this.listaInscripciones.appendChild(item);

    // Actualizar resumen
    this.lblPozoTotal.innerHTML = `$${pozoTotal.toFixed(2)}`;
    this.lblPorcentajeEscuadra.innerHTML = `${porcentajeEscuadra.toFixed(2)}%`;
    if (this.lblPorcentajeCoach) {
      this.lblPorcentajeCoach.innerHTML = `${porcentajeEscuadrasConCoach.toFixed(2)}%`;
    }
    this.lblTotalEstaciones.innerHTML = `${totalEstaciones}`;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}