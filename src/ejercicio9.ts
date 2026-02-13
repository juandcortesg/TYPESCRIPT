function procesarNumero(
    numero: number,
    callback: (resultado: number) => void
): void {
    let resultado = numero * 2;
    callback(resultado);
}

procesarNumero(5, function(resultado) {
    console.log("Resultado:", resultado);
});