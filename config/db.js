import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import dbConfig from "./config.js";

dotenv.config();

const env = process.env.NODE_ENV || "development";
const config = dbConfig[env];

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
    logging: false,
  },
);

export default sequelize;
