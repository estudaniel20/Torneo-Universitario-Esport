import { mInscripcion } from "./mInscripcion.js";
export class mEscuadra extends mInscripcion {
    _suplentes;
    _tieneCoach;
    constructor({ nombre, suplentes, tieneCoach = false, }) {
        super({ nombre });
        this._suplentes = +suplentes;
        this._tieneCoach = Boolean(tieneCoach);
    }
    set suplentes(valor) {
        this._suplentes = +valor;
    }
    get suplentes() {
        return this._suplentes;
    }
    set tieneCoach(valor) {
        this._tieneCoach = Boolean(valor);
    }
    get tieneCoach() {
        return this._tieneCoach;
    }
    montoPagar() {
        const cuotaBase = 20;
        return cuotaBase + this._suplentes * 2;
    }
    cuposSala() {
        const puestosTitulares = 5;
        return puestosTitulares + this._suplentes;
    }
}
//# sourceMappingURL=mEscuadra.js.map