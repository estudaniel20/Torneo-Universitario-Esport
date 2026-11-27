export default class vTorneoPlain {
    vista;
    btNuevaInscripcion;
    listaInscripciones;
    lblPozoTotal;
    lblPorcentajeEscuadra;
    lblPorcentajeCoach;
    lblTotalEstaciones;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevaInscripcion = document.getElementById("body_btNuevaInscripcion");
        this.listaInscripciones = document.getElementById("body_listaInscripciones");
        this.lblPozoTotal = document.getElementById("body_lblPozoTotal");
        this.lblPorcentajeEscuadra = document.getElementById("body_lblPorcentajeEscuadra");
        this.lblPorcentajeCoach = document.getElementById("body_lblPorcentajeCoach");
        this.lblTotalEstaciones = document.getElementById("body_lblTotalEstaciones");
    }
    onNuevaInscripcion(callback) {
        this.btNuevaInscripcion.onclick = callback;
    }
    reportar({ nombre, montoPagar, cuposSala, pozoTotal, porcentajeEscuadra, porcentajeEscuadrasConCoach, totalEstaciones, }) {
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
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vTorneoPlain.js.map