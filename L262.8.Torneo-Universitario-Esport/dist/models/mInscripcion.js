export class mInscripcion {
    _nombre;
    constructor({ nombre }) {
        this._nombre = nombre.trim();
    }
    set nombre(valor) {
        this._nombre = valor.trim();
    }
    get nombre() {
        return this._nombre;
    }
    get cupoBase() {
        return 1;
    }
}
//# sourceMappingURL=mInscripcion.js.map