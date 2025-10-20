const { createElement } = require("react");

async function verificarStatus(){
    const url = "http://172.16.73.83:3000"
    let resposta = await fetch(`${url}/status`);
    let resultado = await resposta.json();
    let text = resultado.Status
    let divStatus = document.getElementById("Status");
    let listaReceitas = [];
    for(let i = 0; i < 10; i++){
        listaReceitas.push(text)
    }
    listaReceitas.forEach(elemento => {
        let paragrafo = document.createElement("p");
        paragrafo.innerText = elemento;
        paragrafo.style.margin = "100px"
        divStatus.appendChild(paragrafo)
    })
}