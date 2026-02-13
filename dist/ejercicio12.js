"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function multiplicarPorCinco(numero) {
    return new Promise((resolve, reject) => {
        if (numero > 0) {
            resolve(numero * 5);
        }
        else {
            reject("El número debe ser mayor a 0");
        }
    });
}
multiplicarPorCinco(3)
    .then((resultado) => {
    console.log("Resultado:", resultado);
})
    .catch((error) => {
    console.error(error);
});
//# sourceMappingURL=ejercicio12.js.map