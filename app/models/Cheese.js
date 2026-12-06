import { Model, DataTypes, where } from "sequelize";
import {sequelize} from "./sequelize-client.js";

class Cheese extends Model {

  static async findAvailable() {
    return this.findAll({
      where: { disponible: true },
      order: [['nom', 'ASC']],
      include: 'region',
    });
  }

  static async findLatest(n){
    return this.findAll({
        where: { disponible: true},
        order: [['createdAt','DESC']],
        limit: n, 
        include: 'region',
    });
  }

  get prixFormate() {
    const prixNombre = Number(this.prix);
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(prixNombre); 
  }


}

Cheese.init(
    {
        nom: {type:DataTypes.TEXT, allowNull: false},
        description: {type: DataTypes.TEXT, allowNull: false},
        lait: {type:DataTypes.STRING, allowNull: false},
        prix: {type:DataTypes.DECIMAL(5,2), allowNull: false},
        reference: {type:DataTypes.STRING, allowNull: false, unique: true},
        disponible: {type:DataTypes.BOOLEAN, allowNull: false, defaultValue:true},
    },
    {sequelize, tableName: 'cheese'}
)

export default Cheese