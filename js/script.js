//Atrapar los elementos de HTML
const botonAnalizar = document.getElementById('btn-analizar');
const inputPH = document.getElementById('input-ph');
const parrafoResultado = document.getElementById('resultado');

//Escuchar el click
botonAnalizar.addEventListener('click', function () {
    //Convertir el texto del input a numero decimal (parseFloat)
    const valorPH = parseFloat(inputPH.value);


//Aqui vamos a validar el que este en 0 y 14
if (isNaN(valorPH) || valorPH < 0 || valorPH > 14) {
    parrafoResultado.innerText = "Error: Ingres aun valor valido entre 0 y 14.";
    parrafoResultado.style.color = "gray";
}
else if (valorPH < 7) {
    parrafoResultado.innerText = "Suelo Acido. Requiere atencion.";
    parrafoResultado.style.color = "red"
}
else if (valorPH === 7) {
    parrafoResultado.innerText = "Suelo Neutro, Condiciones Optimas.";
    parrafoResultado.style.color = "green";
}
else {
    parrafoResultado.innerText = "Suelo Alcalino, Requiere tramiento.";
    parrafoResultado.style.color = "blue";
}
});