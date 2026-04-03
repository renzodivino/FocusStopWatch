const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
    }
    
);

sequelize.authenticate()
    .then(() => console.log('conectado ao MySQL'))
    .catch(err => console.error('erro ao conectar:', err.message));

module.exports = sequelize;