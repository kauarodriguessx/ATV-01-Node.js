// Importando o Express com ES6 Modules
import express from "express";
// Importando os Models
import Cliente from "../models/Cliente.js";

// Método do express usado para criar as rotas da aplicação
const router = express.Router();

// 1. ROTA DE LISTAGEM (Buscando direto do seu MySQL Oficial)
router.get("/clientes", (req, res) => {
    Cliente.findAll().then((clientes) => {
        // Envia os dados reais do banco para a view 'clientes.ejs'
        res.render("clientes", {
            clientes: clientes
        });
    }).catch((erro) => {
        res.status(500).send("Erro ao carregar a lista: " + erro);
    });
});

// 2. ROTA DE CADASTRO (O "Create" do seu CRUD)
router.post("/clientes/new", (req, res) => {
    const nome = req.body.nome;
    const passagem = req.body.passagem;
    const titulos = req.body.titulos;
    
    Cliente.create({
        nome : nome,
        passagem : passagem,
        titulos : titulos
    }).then(() => {
        // Agora que a listagem funciona, podemos voltar a redirecionar para a tabela!
        res.redirect("/clientes");
    }).catch((erro) => {
        console.log("Erro ao salvar: " + erro);
        res.status(500).send("Erro ao salvar no banco: " + erro.message);
    });
});

// ROTA PARA EXIBIR O FORMULÁRIO DE CADASTRO
router.get("/clientes/formulario_cadastro", (req, res) => {
    // Aqui dentro vai o nome EXATO do arquivo .ejs que você criou (sem o .ejs no final)
    res.render("formulario_cadastro"); 
});

// 3. ROTA DE EXCLUSÃO (O "Delete" do seu CRUD)
router.post("/clientes/delete/:id", (req, res) => {
    const id = req.params.id;
    
    Cliente.destroy({
        where: {
            id: id
        }
    }).then(() => {
        res.redirect("/clientes");
    }).catch((erro) => {
        console.log("Erro ao deletar: " + erro);
        res.status(500).send("Erro ao deletar do banco: " + erro.message);
    }); 
});

//ROTA DE EDIÇÃO DE CLIENTES
router.get("/clientes/edit/:id", (req, res) => {
    const id = req.params.id
    Cliente.findByPk(id).then(function(cliente) {
        res.render("clienteEdit", {
            cliente: cliente
        })
    })
})

// ROTA DE ALTERAÇÃO DE CLIENTES
router.post("/clientes/update/:id", (req, res) => {
    // Pegando o ID da URL. Se o seu formulário enviar o id oculto pelo body, pode manter req.body.id
    const id = req.params.id; 
    
    const nome = req.body.nome;
    const passagem = req.body.passagem;
    const titulos = req.body.titulos;

    Cliente.update(
        {
            nome: nome,
            passagem: passagem,
            titulos: titulos
        },
        { where: { id: id } }
    ).then(() => {
        res.redirect("/clientes");
    }).catch((erro) => {
        console.log("Erro ao atualizar: " + erro);
        res.status(500).send("Erro ao atualizar no banco: " + erro.message);
    }); 
});
// Exportando o módulo para usá-lo no index.js
export default router;