// Conversor de libra por polegada ( Psi ) quadrada para Quilograma-força por metro quadrado ( kgf/m² )
// 1 psi é igual a 703,07

let resposta = document.getElementById('resposta')

function principal(){
/*     let psi = 1, kgf = 703.07 */
    let kgf = 703.07
    let psi = Number(document.getElementById('psi').value)
    let final = psi * kgf 

    console.log(`${psi} é igual a ${final.toFixed(2)}kgf/m²`)

    resposta.innerHTML = ``
    resposta.innerHTML += `${psi} é igual a ${final.toFixed(2)}kgf/m²`
}
