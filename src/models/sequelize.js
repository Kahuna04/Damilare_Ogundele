import { Sequelize } from "sequelize";
import { config } from "../config/index.js";

let sequelizeConfig;
if (process.env.NODE_ENV === "test") {
  sequelizeConfig = new Sequelize("wms_test", config.db.user, config.db.password, {
    host: config.db.host,
    port: config.db.port,
    dialect: "mysql",
    logging: false,
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
  });
} else {
  sequelizeConfig = new Sequelize(config.db.database, config.db.user, config.db.password, {
    host: config.db.host,
    port: config.db.port,
    dialect: "mysql",
    logging: config.db.logging ? console.log : false,
    pool: { max: 20, min: 0, acquire: 30000, idle: 10000 }
  });
}

export const sequelize = sequelizeConfig;

export async function assertDatabaseConnectionOk() {
  try {
    await sequelize.authenticate();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unable to connect to the database:", error.message);
    throw error;
  }
}
