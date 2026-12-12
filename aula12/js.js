class Despesa{
    constructor(id, ano, mes,dia,  tipo, descricao, valor){
        this.id = id
        this.ano = ano
        this.mes = mes
        this.dia = dia
        this.tipo = tipo
        this.descricao = descricao
        this.valor = valor
    }
}

function cadastrarDespesa(){
    let ano = document.getElementById('ano').value
    let mes = document.getElementById('mes').value
    let dia = document.getElementById('dia').value
    let desc = document.getElementById('desc').value
    let valor = document.getElementById('valor').value
    let tipo = document.getElementById('tipo').value

    let despesas = JSON.parse(localStorage.getItem("registro_despesa")) || []
    //despesas.push("oijhgf")

    let id = despesas.length > 0 ? despesas[despesas.length - 1].id + 1 : 1

    let novaDespesa = new Despesa(id, ano, mes, dia, tipo, desc, valor)
    despesas.push(novaDespesa);

    localStorage.setItem("registro_despesa", JSON.stringify(despesas))

    alert("Cadastrado")
    mostrar()
}

function mostrar(){
    let tela = document.getElementById('respTela')
    let json = JSON.parse(localStorage.getItem("registro_despesa"))

    tela.innerHTML = ''

json.forEach(d => {
        if (d.id == 0) return
        tela.innerHTML += `<div class="card">
            <p><b>Data</b>: ${d.dia} de ${d.mes} de ${d.ano}</p>
            <p><b>Descrição</b>: ${d.descricao}</p>
            <p><b>Valor</b>: R$ ${d.valor}</p>
            <p><b>Tipo</b>: ${d.tipo}</p>
        </div>` 

    });
}

