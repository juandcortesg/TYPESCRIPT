"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function procesarNumero(numero, callback) {
    let resultado = numero * 2;
    callback(resultado);
}
procesarNumero(5, function (resultado) {
    console.log("Resultado:", resultado);
});
//# sourceMappingURL=ejercicio9.js.map