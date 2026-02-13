"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function validarNumero(numero, callback) {
    if (numero > 0) {
        callback(numero);
    }
    else {
        console.error("Error: el número es negativo");
    }
}
validarNumero(10, function (num) {
    console.log("Número válido:", num);
});
//# sourceMappingURL=ejercicio10.js.map