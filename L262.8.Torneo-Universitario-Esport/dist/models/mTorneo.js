import { mEscuadra } from "./mEscuadra.js";
export default class mTorneo {
    acPozoTotal = 0;
    acCuposSala = 0;
    cntTotal = 0;
    cntEscuadra = 0;
    cntEscuadraConCoach = 0;
    procesar(ins) {
        const montoIns = ins.montoPagar();
        const cuposIns = ins.cuposSala();
        this.acPozoTotal += montoIns;
        this.acCuposSala += cuposIns;
        this.cntTotal++;
        if (ins instanceof mEscuadra) {
            this.cntEscuadra++;
            if (ins.tieneCoach) {
                this.cntEscuadraConCoach++;
            }
        }
    }
    get pozoTotal() {
        return this.acPozoTotal;
    }
    get totalEstaciones() {
        return this.acCuposSala;
    }
    porcentajeEscuadra() {
        if (this.cntTotal === 0)
            return 0;
        return (this.cntEscuadra / this.cntTotal) * 100;
    }
    porcentajeEscuadrasConCoach() {
        if (this.cntEscuadra === 0)
            return 0;
        return (this.cntEscuadraConCoach / this.cntEscuadra) * 100;
    }
}
//# sourceMappingURL=mTorneo.js.map