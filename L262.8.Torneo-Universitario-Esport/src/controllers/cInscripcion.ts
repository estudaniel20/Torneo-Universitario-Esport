// controllers/CInscripcion.ts
import { iInscripcion } from "../interfaces/iInscripcion.js";
import { mInscripcion } from "../models/mInscripcion.js";
import { mIndividual } from "../models/mIndividual.js";
import { mEscuadra } from "../models/mEscuadra.js";

export default class cInscripcion {
  private vista: iInscripcion;
  private callback!: (inscripcion: mInscripcion | null) => void;

  constructor(vista: iInscripcion) {
    this.vista = vista;
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  solicitarInscripcion(callback: (inscripcion: mInscripcion | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btCancelarOnClick(): void {
    this.callback(null);
    this.vista.ocultar();
  }

  private btAceptarOnClick(): void {
    const datos = {
      nombre: this.vista.nombre,
    };

    let inscripcion: mInscripcion;

    if (this.vista.tipoEscuadra) {
      inscripcion = new mEscuadra({
        ...datos,
        suplentes: this.vista.suplentes,
        tieneCoach: this.vista.tieneCoach,
      });
    } else {
      inscripcion = new mIndividual({
        ...datos,
        miembroClub: this.vista.miembroClub,
      });
    }

    this.callback(inscripcion);
    this.vista.ocultar();
  }
}