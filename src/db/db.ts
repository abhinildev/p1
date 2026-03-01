import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config()

const dburi=process.env.DB;

if(!dburi){
    throw new Error("db uri not defined in .env")
}

const sequelizedb=new Sequelize(dburi,{
    dialect:"postgres",
    protocol:"postgres",
})
export default sequelizedb;