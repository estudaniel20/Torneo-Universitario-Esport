export default class vInscripcionBootstrap {
    inNombre;
    selTipo;
    chkMiembroClub;
    inSuplentes;
    chkTieneCoach;
    rowMiembroClub;
    rowSuplentes;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inNombre = document.getElementById("ins_inNombre");
        this.selTipo = document.getElementById("ins_selTipo");
        this.chkMiembroClub = document.getElementById("ins_chkMiembroClub");
        this.inSuplentes = document.getElementById("ins_inSuplentes");
        this.chkTieneCoach = document.getElementById("ins_chkTieneCoach");
        this.rowMiembroClub = document.getElementById("ins_rowMiembroClub");
        this.rowSuplentes = document.getElementById("ins_rowSuplentes");
        this.btCancelar = document.getElementById("ins_btCancelar");
        this.btAceptar = document.getElementById("ins_btAceptar");
        const elementoModal = document.getElementById("inscripcion");
        this.modal = new bootstrap.Modal(elementoModal);
        // Mostrar/ocultar campos según categoría de inscripción
        this.selTipo.onchange = () => this.actualizarCampos();
    }
    actualizarCampos() {
        if (this.selTipo.value === "escuadra") {
            this.rowSuplentes.hidden = false;
            this.rowMiembroClub.hidden = true;
        }
        else {
            this.rowSuplentes.hidden = true;
            this.rowMiembroClub.hidden = false;
        }
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get tipoEscuadra() {
        return this.selTipo.value === "escuadra";
    }
    get miembroClub() {
        return this.chkMiembroClub.checked;
    }
    get suplentes() {
        return this.inSuplentes ? +this.inSuplentes.value : 0;
    }
    get tieneCoach() {
        return this.chkTieneCoach ? this.chkTieneCoach.checked : false;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inNombre.value = "";
        this.selTipo.value = "individual";
        this.chkMiembroClub.checked = false;
        this.inSuplentes.value = "0";
        if (this.chkTieneCoach)
            this.chkTieneCoach.checked = false;
        this.actualizarCampos();
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=vInscripcionBootstrap.js.map