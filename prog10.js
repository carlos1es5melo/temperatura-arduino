// Conversor de celsius para fahrenheit
// °F = (°C × 1,8) + 32

let resposta = document.getElementById('resposta')
let formula = document.getElementById('formula')

function principal(){

    let celsius = Number(document.getElementById('celsius').value)
    let fahrenheit = (celsius * 1.8) + 32

    console.log(fahrenheit)

    resposta.innerHTML = ``
    resposta.innerHTML = `${celsius}°C é igual a ${fahrenheit}°F<br>`
    formula.innerHTML = ``
    formula.innerHTML = `(${celsius} <strong>°C</strong> × 1,8) + 32 = ${fahrenheit}°F`
}
