function validarNumero(
    numero: number,
    callback: (num: number) => void
): void {

    if (numero > 0) {
        callback(numero);
    } else {
        console.error("Error: el número es negativo");
    }
}

validarNumero(10, function(num) {
    console.log("Número válido:", num);
});