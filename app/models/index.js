import Cheese from "./Cheese.js";
import Region from "./Region.js";
import Characteristic from "./Characteristic.js";


Region.hasMany(Cheese,{
    foreignKey: 'id_region',
    as: 'cheeses'
});

Cheese.belongsTo(Region,{
    foreignKey: 'id_region',
    as: 'region'
});

Cheese.belongsToMany(Characteristic,{
    through: 'cheese_has_characteristic',
    foreignKey: 'id_cheese',
    otherKey: 'id_characteristic',
    as: 'characteristics',
    timestamps: false
});

Characteristic.belongsToMany(Cheese,{
    through: 'cheese_has_characteristic',
    foreignKey: 'id_characteristic',
    otherKey: 'id_cheese',
    as: 'cheeses',
    timestamps: false
});

export { Cheese, Region, Characteristic};