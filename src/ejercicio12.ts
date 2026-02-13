function multiplicarPorCinco(numero: number): Promise<number> {
    return new Promise((resolve, reject) => {
        if (numero > 0) {
            resolve(numero * 5);
        } else {
            reject("El número debe ser mayor a 0");
        }
    });
}

multiplicarPorCinco(3)
    .then((resultado: number) => {
        console.log("Resultado:", resultado);
    })
    .catch((error: unknown) => {
        console.error(error);
    });