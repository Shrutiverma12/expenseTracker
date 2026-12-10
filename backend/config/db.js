import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('testDB', 'root', 'Shruti123@', {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: 'mysql',
  logging: false,
});

export default sequelize;
