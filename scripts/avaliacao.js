//function 
//getElementById
//addEventListner

// ------------ QUESTAO 1 ----------------- //
function exemplo1(){
    // ESCREVE O ENUNCIADO
    //SOME 2 NUMEROS
    const numero = Number(prompt("Digite um numero:"))
    const numero2 = Number(prompt("Digite outro numero:"))
    alert(numero+numero2)
}
const buttonExemplo1 = document.getElementById("questao1")
buttonExemplo1.addEventListener("click", () => { exemplo1() })

// ------------ QUESTAO 2 ----------------- //
function exemplo2(){
    // ESCREVE O ENUNCIADO
    //SOME 2 NUMEROS
    let exemplo2 = 2 

    if(exemplo2 == 1){
        console.log("ocupado");
    } else if (exemplo2 == 2) {
        console.log("reservado");
    } else {
        console.log("livre");
    }

}
const buttonExemplo2 = document.getElementById("questao2")
buttonExemplo2.addEventListener("click", () => { exemplo2() })