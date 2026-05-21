// Importando o Express
// const express = require("express")
import express from "express";
// Importando o controller de cliente (onde estão as rotas)
// ClienteController
import ClienteController from "./controllers/ClienteController.js";
// ProdutoController
import PedidoController from "./controllers/PedidoController.js";
// PedidoController
import ProdutoController from "./controllers/ProdutoController.js";
//importando o arquivo de conexão com o banco
import connection from "./config/sequelize-config.js";

// Realizando a conexão com o banco de dados
connection.authenticate().then(() => {
    console.log("Conexão com o banco de dados realizada com sucesso!");
    
    // Um único .sync para cuidar de TODOS os models do projeto de forma segura
    return connection.sync({ force: false }); 
}).then(() => {
    console.log("Todas as tabelas foram sincronizadas e criadas com sucesso!");
}).catch((error) => {
    console.log(`Ocorreu um erro ao se conectar ou sincronizar o banco: ${error}`);
});

// Iniciando o Express 
const app = express() 
// Define o EJS como Renderizador de páginas
app.set('view engine', 'ejs')
// Define o uso da pasta "public" para uso de arquivos estáticos
app.use(express.static('public'));

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');


//ativando o uso rotas
app.use("/", ClienteController);
app.use("/", PedidoController);
app.use("/", ProdutoController);

// ROTA PRINCIPAL
app.get("/",function(req,res){
    res.render("index")
})

app.use(express.urlencoded({ extended: false}))
app.use(express.json())




// INICIA O SERVIDOR NA PORTA 8080
const port = 8080
app.listen(port, function(erro){
    if(erro) {
        console.log("Ocorreu um erro!")

    }else{
        console.log(`Servidor iniciado com sucesso em http://localhost:${port}`)
    }
})