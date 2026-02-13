function multiplicarPorCinco(numero: number): Promise<number> {
    return new Promise((resolve, reject) => {

        if (numero > 0) {
            resolve(numero * 5);
        } else {
            reject("Error: el número debe ser mayor que 0");
        }

    });
}