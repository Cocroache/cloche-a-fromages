import { sequelize } from '../app/models/sequelize-client.js';
import {Cheese, Region, Characteristic} from '../app/models/index.js';
import data from '../data/cheeses.json' with {type: 'json'}



try{
    await sequelize.sync({ force: true});
    console.log(data.regions);

    const regionsData = data.regions
    const regions = regionsData.map((regions) => ({ nom: regions }));
    const region = await Region.bulkCreate(regions);

    const caracteristiquesData = data.characteristics
    const characteristics = caracteristiquesData.map((characteristics) => ({libelle: characteristics}));
    const characteristic = await Characteristic.bulkCreate(characteristics);

    console.log('Base remise à zéro');
    
} catch (error) {
     console.error('❌ Création impossible :', error.message);
} finally {

  await sequelize.close();
}

