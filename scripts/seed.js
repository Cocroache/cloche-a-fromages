import { sequelize } from '../app/models/sequelize-client.js';
import {Cheese, Region, Characteristic} from '../app/models/index.js';
import data from '../data/cheeses.json' with {type: 'json'}



try{
    await sequelize.sync({ force: true});
    console.log(data.regions);

    const regionsData = data.regions
console.log(regionsData);

const regions = regionsData.map((regions) => ({ nom: regions }));
console.log(regions);

const region = await Region.bulkCreate(regions);

    console.log('Base remise à zéro');
    
} catch (error) {
     console.error('❌ Création impossible :', error.message);
} finally {

  await sequelize.close();
}

