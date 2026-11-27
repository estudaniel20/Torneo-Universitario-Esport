// #region - Enunciado: 8. TORNEO UNIVERSITARIO DE E-SPORTS
/** 
En el módulo de registro de un torneo gamer (clase mayor: 
MTorneo ) se procesan las inscripciones (clase menor base:
MInscripcion ), conociendo el nombre del participante o equipo. Existen dos categorías especializadas: Categoría Individual
(M
Individual , con cuota base de $8 y un 25% de descuento si es miembro del club organizador) y Categoría Escuadra
(M
Escuadra , con cuota base de $20 más $2 por cada jugador suplente registrado).
Se requiere determinar el monto a pagar por cada inscripción, el pozo total recaudado y el porcentaje de inscripciones que
correspondieron a la categoría Escuadra.
Datos de entrada:
Nombre: Team Alpha , Tipo: Escuadra , Suplentes: 2
Nombre:Carlos , Tipo: Individual , Miembro club: Sí
Nombre: Elena , Tipo: Individual , Miembro club: No
Nombre: Nova Gaming , Tipo: Escuadra , Suplentes: 1
La salida requerida presenta el siguiente formato:
Team Alpha paga: $24
Carlos paga: $6
Elena paga: $8
Nova Gaming paga: $22
Pozo total recaudado: $60
Porcentaje de inscripciones en Escuadra: 50%
*/
// #endregion

import mTorneo from "../models/mTorneo.js";
import { iTorneo } from "../interfaces/iTorneo.js";
import cInscripcion from "./cInscripcion.js";

export default class cTorneo {
  private mTorneo: mTorneo = new mTorneo();
  private vTorneo: iTorneo;
  private cInscripcion: cInscripcion;

  constructor(vistaTorneo: iTorneo, controladorInscripcion: cInscripcion) {
    this.vTorneo = vistaTorneo;
    this.cInscripcion = controladorInscripcion;

    this.vTorneo.onNuevaInscripcion(() => this.procesar1Inscripcion());
  }

  private procesar1Inscripcion(): void {
    this.cInscripcion.solicitarInscripcion((inscripcion) => {
      if (inscripcion !== null) {
        this.mTorneo.procesar(inscripcion);

        this.vTorneo.reportar({
          nombre: inscripcion.nombre,
          montoPagar: inscripcion.montoPagar(),
          cuposSala: inscripcion.cuposSala(),
          pozoTotal: this.mTorneo.pozoTotal,
          porcentajeEscuadra: this.mTorneo.porcentajeEscuadra(),
          porcentajeEscuadrasConCoach: this.mTorneo.porcentajeEscuadrasConCoach(),
          totalEstaciones: this.mTorneo.totalEstaciones,
        });
      }
    });
  }
}