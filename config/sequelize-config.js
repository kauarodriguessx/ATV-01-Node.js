import Sequelize from "sequelize";

const connection = new Sequelize('corinthians', 'root', '12345678', {
    host: 'localhost',
    dialect: 'mysql',
    timezone: '-03:00'
});

export default connection;