export default class vTorneoBootstrap {
    btNuevaInscripcion;
    tbInscripciones;
    lblPozoTotal;
    lblPorcentajeEscuadra;
    lblPorcentajeCoach;
    lblTotalEstaciones;
    constructor() {
        this.btNuevaInscripcion = document.getElementById("body_btNuevaInscripcion");
        this.tbInscripciones = document.getElementById("body_tbInscripciones");
        this.lblPozoTotal = document.getElementById("body_lblPozoTotal");
        this.lblPorcentajeEscuadra = document.getElementById("body_lblPorcentajeEscuadra");
        this.lblPorcentajeCoach = document.getElementById("body_lblPorcentajeCoach");
        this.lblTotalEstaciones = document.getElementById("body_lblTotalEstaciones");
    }
    onNuevaInscripcion(callback) {
        this.btNuevaInscripcion.onclick = callback;
    }
    reportar({ nombre, montoPagar, cuposSala, pozoTotal, porcentajeEscuadra, porcentajeEscuadrasConCoach, totalEstaciones, }) {
        // Agregar fila a la tabla de inscripciones
        const fila = document.createElement("tr");
        fila.innerHTML = `
      <td>${nombre}</td>
      <td class="text-end">$${montoPagar.toFixed(2)}</td>
      <td class="text-end">${cuposSala}</td>
    `;
        this.tbInscripciones.appendChild(fila);
        // Actualizar resumen
        this.lblPozoTotal.innerHTML = `$${pozoTotal.toFixed(2)}`;
        this.lblPorcentajeEscuadra.innerHTML = `${porcentajeEscuadra.toFixed(2)}%`;
        if (this.lblPorcentajeCoach) {
            this.lblPorcentajeCoach.innerHTML = `${porcentajeEscuadrasConCoach.toFixed(2)}%`;
        }
        this.lblTotalEstaciones.innerHTML = `${totalEstaciones}`;
    }
}
//# sourceMappingURL=vTorneoBootstrap.js.map