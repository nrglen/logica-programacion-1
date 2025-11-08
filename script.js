const mayor = document.getElementById("mayor"); 
const menor = document.getElementById("menor");
const medio = document.getElementById("medio");

document.getElementById("comparar").addEventListener("click", function(event) {
    event.preventDefault(); // Evita que el formulario recargue la página

    const listaNumeros = document.getElementById("lista_numeros").value
        .split(' ')
        .map(Number)
        .filter(num => !isNaN(num)); // Filtra valores no numéricos

    if (listaNumeros.length != 3) {
        alert("Por favor, ingrese tres números separados por espacios.");
        return;
    }


    // Ordenamos los números
    const ordenados = [...listaNumeros].sort((a, b) => a - b);

    if (ordenados[0] === ordenados[1] || ordenados[1] === ordenados[2] || ordenados[0] === ordenados[2]) {
        alert("al menos dos de los numeros son iguales, ingrese tres números distintos.");
        return;
    }

    // Mostramos resultados
    menor.textContent = ordenados[0];
    medio.textContent = ordenados[1];
    mayor.textContent = ordenados[2];
});