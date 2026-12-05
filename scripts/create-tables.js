import { sequelize } from '../app/models/sequelize-client.js';
import {Cheese, Region, Characteristic} from '../app/models/index.js';

try{
    await sequelize.sync({ force: true});
    console.log('✅ Tables créées');
    
} catch (error) {
     console.error('❌ Création impossible :', error.message);
} finally {

  await sequelize.close();
}

