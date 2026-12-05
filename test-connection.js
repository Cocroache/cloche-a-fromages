
import { sequelize } from './app/models/sequelize-client.js';

try {
 
  await sequelize.authenticate();
  console.log('✅ Connexion réussie');
} catch (error) {

  console.error('❌ Connexion impossible :', error.message);
} finally {

  await sequelize.close();
}