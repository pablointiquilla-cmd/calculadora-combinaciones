/**
 * Función propia para calcular el factorial de un número de forma iterativa.
 * Cumple con el requerimiento de no usar librerías externas.
 */
function calcularFactorial(numero) {
    if (numero === 0 || numero === 1) return 1;
    let resultado = 1;
    for (let i = 2; i <= numero; i++) {
        resultado *= i;
    }
    return resultado;
}

/**
 * Función para calcular combinaciones estándar: C(n, r) = n! / (r! * (n - r)!)
 */
function calcularCombinacion(n, r) {
    return calcularFactorial(n) / (calcularFactorial(r) * calcularFactorial(n - r));
}

// Evento de escucha para el botón de cálculo
document.getElementById('btnCalcularCombinaciones').addEventListener('click', function() {
    
    // Captura estricta de elementos mediante document.getElementById().value
    const n1Val = document.getElementById('n1').value;
    const r1Val = document.getElementById('r1').value;
    const n2Val = document.getElementById('n2').value;
    const r2Val = document.getElementById('r2').value;

    // 1. Validación de campos vacíos
    if (n1Val === "" || r1Val === "" || n2Val === "" || r2Val === "") {
        alert("Por favor, complete todos los campos numéricos.");
        return;
    }

    const n1 = parseInt(n1Val);
    const r1 = parseInt(r1Val);
    const n2 = parseInt(n2Val);
    const r2 = parseInt(r2Val);

    // 2. Validación de valores negativos
    if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
        alert("Los valores no pueden ser negativos.");
        return;
    }

    // 3. Validación de consistencia lógica (Evitar que r sea mayor que n)
    if (r1 > n1) {
        alert("Error en el Grupo 1: El valor de r no puede ser mayor que n.");
        return;
    }
    if (r2 > n2) {
        alert("Error en el Grupo 2: El valor de r no puede ser mayor que n.");
        return;
    }

    // 4. Validación técnica para evitar desbordamientos (JavaScript maneja de forma exacta hasta factorial de 170)
    if (n1 > 170 || n2 > 170) {
        alert("Por cuestiones de desbordamiento numérico en JavaScript, los valores de 'n' no deben superar 170.");
        return;
    }

    // Ejecución de la lógica de combinaciones para cada grupo
    const combinacionesGrupo1 = calcularCombinacion(n1, r1);
    const combinacionesGrupo2 = calcularCombinacion(n2, r2);

    // Producto total de ambos grupos independientes
    const totalCombinaciones = combinacionesGrupo1 * combinacionesGrupo2;

    // Formatear los números para que sean legibles visualmente (con separador de miles)
    document.getElementById('resGrupo1').innerText = combinacionesGrupo1.toLocaleString('de-DE');
    document.getElementById('resGrupo2').innerText = combinacionesGrupo2.toLocaleString('de-DE');
    document.getElementById('totalCombinaciones').innerText = totalCombinaciones.toLocaleString('de-DE');

    // Quitar la clase 'hidden' para mostrar el cuadro de resultados
    document.getElementById('resultadoCombinaciones').classList.remove('hidden');
});