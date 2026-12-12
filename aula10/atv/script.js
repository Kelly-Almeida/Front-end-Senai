async function cidade() {
    const estado = document.getElementById("estado").value;

    const selectCidade = document.getElementById("cidade");

    if (!estado){
        alert("Selecione um estado")
        console.log("Maldito >:[")
    };

    const url = `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estado}/municipios`;
    const resp = await fetch(url);
    const dados = await resp.json();

    dados.forEach((dado) => {
        selectCidade.innerHTML += `<option value="${dado.nome}">${dado.nome}</option>`;
    });
}

async function carregar() {
    const url = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome';
    const resp = await fetch(url);
    const dados = await resp.json();

    const estado = document.getElementById("estado");
    dados.forEach((dado) => {
        estado.innerHTML += `<option value="${dado.sigla}">${dado.nome}</option>`;
    });
}

async function buscar() {
    const estado = document.getElementById("estado").value;
    const cidade = document.getElementById("cidade").value;
    const logradouro = document.getElementById("logradouro").value;
    const lista = document.getElementById("lista");

    if (!estado || !cidade || !logradouro) {
        alert("Preencha todos os campos!!");
        return;
    }

    const url = `https://viacep.com.br/ws/${estado}/${cidade}/${logradouro}/json/`;
    const resp = await fetch(url);
    const dados = await resp.json();

    lista.innerHTML = "";

    if (Array.isArray(dados) && dados.length > 0) {
        dados.forEach((dado) => {
            lista.innerHTML += `<h3>CEP: ${dado.cep} - Bairro: ${dado.bairro}</h3>`;
        });
    } else {
        lista.innerHTML = "<p>Nenhum CEP encontrado para estes dados.</p>";
    }
}