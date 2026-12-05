import { Model, DataTypes } from "sequelize";
import {sequelize} from "./sequelize-client.js";

class Region extends Model {}

Region.init(
    {
        nom: {type:DataTypes.STRING, allowNull: false, unique: true},
    },
    {sequelize, tableName: 'region'}
);

export default Region;