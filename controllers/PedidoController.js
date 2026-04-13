//Importando o Express com ES6 Modules (nova)
import express from "express"
//Método do express usado para criar as rotas da aplicação
const router = express.Router()

// ROTA PRODUTOS
router.get("/produtos",function(req,res){
    const produtos = [
        {nome: "Uniforme Reserva 1910", periodo: "1910-1920", descricao: "O primeiro uniforme do Corinthians, em listras verticais brancas e pretas, usado na fundação do time.", imagem: "camisa1910.jpg"},
        {nome: "Uniforme 1977", periodo: "1977", descricao: "Camisa clássica da Democracia Corinthiana, usada no título paulista daquele ano.", imagem: "uniforme1977.webp"},
        {nome: "Uniforme 1990", periodo: "1990", descricao: "A camisa do primeiro título brasileiro do Corinthians, registrada como um marco na história do clube.", imagem: "uniforme1990.webp"},
        {nome: "Uniforme 2012", periodo: "2012", descricao: "O uniforme campeão da Libertadores e do Mundial, símbolo da maior conquista internacional do clube.", imagem: "2012.jpg"}
    ]
    res.render("produtos", {
        produtos: produtos
    })

})
//Exportando o múdulo para usa-lo em outro arquivo
export default router;
