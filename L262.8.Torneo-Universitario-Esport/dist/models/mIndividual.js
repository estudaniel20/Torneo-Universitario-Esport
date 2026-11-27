import { mInscripcion } from "./mInscripcion.js";
export class mIndividual extends mInscripcion {
    _miembroClub;
    constructor({ nombre, miembroClub, }) {
        super({ nombre });
        this._miembroClub = Boolean(miembroClub);
    }
    set miembroClub(valor) {
        this._miembroClub = Boolean(valor);
    }
    get miembroClub() {
        return this._miembroClub;
    }
    montoPagar() {
        // Cuota base: $8; 25% de descuento si es miembro del club organizador
        const cuotaBase = 8;
        if (this.miembroClub) {
            return cuotaBase * 0.75;
        }
        return cuotaBase;
    }
    cuposSala() {
        // Puesto base (1) + 1 estación de análisis/coach si es miembro del club
        if (this.miembroClub) {
            return this.cupoBase + 1;
        }
        return this.cupoBase;
    }
}
//# sourceMappingURL=mIndividual.js.map