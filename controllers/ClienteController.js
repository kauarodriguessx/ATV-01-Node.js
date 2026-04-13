// Forma de importar CommomJS (antiga)
//const express = requise("express")

//Importando o Express com ES6 Modules (nova)
import express from "express"
//Método do express usado para criar as rotas da aplicação
const router = express.Router()

// ROTA CLIENTES
router.get("/clientes",function(req,res){
    const clientes = [
        {nome: "Sócrates", passagem: "1978-1984", titulos: "Paulista 1979, 1982; Brasileiro 1982", imagem: "socrates.jpg"},
        {nome: "Marcelinho Carioca", passagem: "1993-1998", titulos: "Brasileiro 1998; Paulistas 1995, 1997; Rio-São Paulo 1996", imagem: "marcelinho.jpg"},
        {nome: "Rivelino", passagem: "1974-1978", titulos: "Paulista 1977; Nacional 1976", imagem: "rivelino.jpg"},
        {nome: "Neto", passagem: "1990-1994", titulos: "Brasileiro 1990; Supercopa 1991; Paulista 1995", imagem: "craqueneto.jpg"}
    ]
    res.render("clientes", {
        clientes : clientes
    })
})
//Exportando o múdulo para usa-lo em outro arquivo
export default router;