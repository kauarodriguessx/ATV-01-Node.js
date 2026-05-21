import Sequelize from "sequelize";
import connection from "../config/sequelize-config.js";

const Cliente = connection.define('clientes', {
    nome: {
        type: Sequelize.STRING,
        allowNull: false
    },
    passagem: {
        type: Sequelize.STRING,
        allowNull: false // Ex: "1978-1984"
    },
    titulos: {
        type: Sequelize.TEXT, // Usando TEXT caso a lista de títulos seja muito longa
        allowNull: false
    }
   
});


export default Cliente;