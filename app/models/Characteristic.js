import { Model, DataTypes } from "sequelize";
import {sequelize} from "./sequelize-client.js";

class Characteristic extends Model {}

Characteristic.init(
    {
        libelle: {type:DataTypes.STRING, allowNull: false, unique: true},
    },
    {sequelize, tableName: 'characteristic'}

);

export default Characteristic