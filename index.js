const express = require('express')
const App = express()

App.use(express.json())


let lista_de_tarefas = [
    {
        "identificacao": 1,
        "titulo": "Estudar para prova de geografia",
        "descricao": "A professora pediu para ver o atlas",
        "data_hora": "21/08/2026 18:00",
        "status": "Vou Fazer"
    }
]


let proximaId = 2

App.get('/', (req, res) => {

    res.status(200).json(lista_de_tarefas)

})

App.post('/add', (req, res) => {

    const { titulo, descricao, status } = req.body

    if (
        !titulo ||
        !descricao ||
        !status ||
        titulo.trim() === "" ||
        descricao.trim() === "" ||
        status.trim() === ""
    ) {

        return res.status(400).json({
            "mensagem": "Não é permitido deixar campos vazios"
        })

    }

    const nova_tarefa = {

        "identificacao": proximaId,

        "titulo": titulo.trim(),

        "descricao": descricao.trim(),

        "data_hora": new Date().toLocaleString('pt-BR'),

        "status": status.trim()

    }

    lista_de_tarefas.push(nova_tarefa)

    proximaId++


    res.status(201).json({

        "mensagem": "Tarefa adicionada com sucesso",

        "tarefa": nova_tarefa

    })

})

App.put('/alter/:id', (req, res) => {

    const id = req.params.id

    const {
        titulo,
        descricao,
        status
    } = req.body

    if (
        !titulo ||
        !descricao ||
        !status ||
        titulo.trim() === "" ||
        descricao.trim() === "" ||
        status.trim() === ""
    ) {

        return res.status(400).json({
            "mensagem": "Não é permitido deixar campos vazios"
        })

    }

    const tarefa = lista_de_tarefas.find(
        tarefa => tarefa.identificacao == id
    )

    if (!tarefa) {

        return res.status(404).json({
            "mensagem": "Tarefa não encontrada"
        })

    }

    tarefa.titulo = titulo.trim()

    tarefa.descricao = descricao.trim()

    tarefa.status = status.trim()


    res.status(200).json({

        "mensagem": "Tarefa alterada com sucesso",

        "tarefa": tarefa

    })

})


App.delete('/del/:id', (req, res) => {

    const id = req.params.id


    const tarefa = lista_de_tarefas.find(
        tarefa => tarefa.identificacao == id
    )

    if (!tarefa) {

        return res.status(404).json({
            "mensagem": "Tarefa não encontrada"
        })

    }

    lista_de_tarefas = lista_de_tarefas.filter(
        tarefa => tarefa.identificacao != id
    )


    res.status(200).json({

        "mensagem": "Tarefa excluída com sucesso"

    })

})

App.listen(3000, () => {

    console.log('Servidor Online na porta 3000')

})