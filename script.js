const buscarCEP = document.querySelector("#CEP");
const enter = document.querySelector("#entrar");
const resultado = document.querySelector("#resultado");

enter.addEventListener("click", buscarMeuCEP);

function buscarMeuCEP() {
    const cep = buscarCEP.value;

    fetch(`https://cep.awesomeapi.com.br/json/${cep}`)
        .then(encontrar => {
            if (!encontrar.ok) {
                return encontrar.text().then(texto => {
                    resultado.innerHTML = `<p>${texto}</p>`;
                   
                    throw new Error(texto);
                });
            }
            return encontrar.json();
        })
        .then(dados => {
            if (dados) {
                exibirResultado(dados);
            }
        })
        .catch(() => {
        });
}

function exibirResultado(dados) {
    resultado.innerHTML = `
        <p>Rua: ${dados.address}</p>
        <p>Bairro: ${dados.district}</p>
        <p>Cidade: ${dados.city}</p>
        <p>Estado: ${dados.state}</p>
    `;
}
