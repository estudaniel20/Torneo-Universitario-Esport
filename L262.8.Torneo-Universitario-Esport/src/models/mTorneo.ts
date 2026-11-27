import { mInscripcion } from "./mInscripcion.js";
import { mEscuadra } from "./mEscuadra.js";

export default class mTorneo {
  private acPozoTotal: number = 0;
  private acCuposSala: number = 0;
  private cntTotal: number = 0;
  private cntEscuadra: number = 0;
  private cntEscuadraConCoach: number = 0;

  procesar(ins: mInscripcion): void {
    const montoIns = ins.montoPagar();
    const cuposIns = ins.cuposSala();

    this.acPozoTotal += montoIns;
    this.acCuposSala += cuposIns;
    this.cntTotal++;

    if (ins instanceof mEscuadra) {
      this.cntEscuadra++;
      if (ins.tieneCoach) {
        this.cntEscuadraConCoach++;
      }
    }
  }

  get pozoTotal(): number {
    return this.acPozoTotal;
  }

  get totalEstaciones(): number {
    return this.acCuposSala;
  }

  porcentajeEscuadra(): number {
    if (this.cntTotal === 0) return 0;
    return (this.cntEscuadra / this.cntTotal) * 100;
  }

  porcentajeEscuadrasConCoach(): number {
    if (this.cntEscuadra === 0) return 0;
    return (this.cntEscuadraConCoach / this.cntEscuadra) * 100;
  }
}