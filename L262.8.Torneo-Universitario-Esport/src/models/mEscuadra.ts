import { mInscripcion } from "./mInscripcion.js";

export class mEscuadra extends mInscripcion {
  private _suplentes: number;
  private _tieneCoach: boolean;

  constructor({
    nombre,
    suplentes,
    tieneCoach = false,
  }: {
    nombre: string;
    suplentes: number;
    tieneCoach?: boolean;
  }) {
    super({ nombre });
    this._suplentes = +suplentes;
    this._tieneCoach = Boolean(tieneCoach);
  }

  set suplentes(valor: number) {
    this._suplentes = +valor;
  }

  get suplentes(): number {
    return this._suplentes;
  }

  set tieneCoach(valor: boolean) {
    this._tieneCoach = Boolean(valor);
  }

  get tieneCoach(): boolean {
    return this._tieneCoach;
  }

  override montoPagar(): number {
    const cuotaBase = 20;
    return cuotaBase + this._suplentes * 2;
  }

  override cuposSala(): number {
    const puestosTitulares = 5;
    return puestosTitulares + this._suplentes;
  }
}