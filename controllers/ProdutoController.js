//Importando o Express com ES6 Modules (nova)
import express from "express"
//Método do express usado para criar as rotas da aplicação
const router = express.Router()

// ROTA PEDIDOS
router.get("/pedidos",function(req,res){
    const pedidos = [
        {historia: "O Corinthians foi fundado em 1º de setembro de 1910 no bairro do Bom Retiro, em São Paulo, por um grupo de operários inspirados pelo clube inglês Corinthian Football Club.", titulos: "Paulista 1914, 1916"},
        {historia: "Nos anos 1970, o clube entrou em sua era mais vitoriosa, com a chamada Democracia Corinthiana liderada por Sócrates, Wladimir e Casagrande.", titulos: "Paulista 1977; Brasileiro 1977"},
        {historia: "O clube conquistou seus primeiros títulos internacionais na década de 2000 e viveu seu auge com a Libertadores e o Mundial de 2012.", titulos: "Libertadores 2012; Mundial 2012"},
        {historia: "O Corinthians segue como um dos maiores times do Brasil, com uma torcida apaixonada e conquistas nacionais e continentais ao longo da história.", titulos: "Brasileiro 1990, 1998, 2011, 2015; Copa do Brasil 1995"}
    ]
    res.render("pedidos", {
        pedidos: pedidos
    })
})
//Exportando o múdulo para usa-lo em outro arquivo
export default router;