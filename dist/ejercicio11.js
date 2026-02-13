"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function multiplicarPorCinco(numero) {
    return new Promise((resolve, reject) => {
        if (numero > 0) {
            resolve(numero * 5);
        }
        else {
            reject("Error: el número debe ser mayor que 0");
        }
    });
}
//# sourceMappingURL=ejercicio11.js.map