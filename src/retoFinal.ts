procesarNotas([3.5, 4.0, 2.8])
    .then(mensaje => console.log(mensaje))
    .catch(error => console.error(error));


    function procesarNotas(notas: number[]): Promise<string> {

    return new Promise((resolve, reject) => {

        let suma = 0;

        for (const nota of notas) {
            suma += nota;
        }

        let promedio = suma / notas.length;

        if (promedio >= 3) {
            resolve("Aprobado con promedio: " + promedio);
        } else {
            reject("Reprobado con promedio: " + promedio);
        }

    });
}

procesarNotas([3.5, 4.0, 2.8])
    .then((mensaje: string) => console.log(mensaje))
    .catch((error: unknown) => console.error(error));