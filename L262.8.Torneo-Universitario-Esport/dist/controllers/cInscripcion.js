import { mIndividual } from "../models/mIndividual.js";
import { mEscuadra } from "../models/mEscuadra.js";
export default class cInscripcion {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarInscripcion(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        const datos = {
            nombre: this.vista.nombre,
        };
        let inscripcion;
        if (this.vista.tipoEscuadra) {
            inscripcion = new mEscuadra({
                ...datos,
                suplentes: this.vista.suplentes,
                tieneCoach: this.vista.tieneCoach,
            });
        }
        else {
            inscripcion = new mIndividual({
                ...datos,
                miembroClub: this.vista.miembroClub,
            });
        }
        this.callback(inscripcion);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cInscripcion.js.map