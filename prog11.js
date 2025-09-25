// Fahrenraint para celsius 
// °C = (F - 32) / 1,8

let resposta = document.getElementById('resposta')

function principal(){
    let f = Number(document.getElementById('f').value)
    let celsius = (f - 32) / 1.8

    console.log(celsius)

    resposta.innerHTML = ``
    resposta.innerHTML += `${f}°F em graus Celsius é igual a ${celsius}°C`

}
