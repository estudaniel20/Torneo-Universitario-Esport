import { mInscripcion } from "./mInscripcion.js";

export class mIndividual extends mInscripcion {
  private _miembroClub: boolean;

  constructor({
    nombre,
    miembroClub,
  }: {
    nombre: string;
    miembroClub: boolean;
  }) {
    super({ nombre });
    this._miembroClub = Boolean(miembroClub);
  }

  set miembroClub(valor: boolean) {
    this._miembroClub = Boolean(valor);
  }

  get miembroClub(): boolean {
    return this._miembroClub;
  }

  override montoPagar(): number {
    // Cuota base: $8; 25% de descuento si es miembro del club organizador
    const cuotaBase = 8;
    if (this.miembroClub) {
      return cuotaBase * 0.75;
    }
    return cuotaBase;
  }

  override cuposSala(): number {
    // Puesto base (1) + 1 estación de análisis/coach si es miembro del club
    if (this.miembroClub) {
      return this.cupoBase + 1;
    }
    return this.cupoBase;
  }
}