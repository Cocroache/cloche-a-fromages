import { sequelize } from "../app/models/sequelize-client.js";
import { Cheese, Region, Characteristic } from "../app/models/index.js";
import data from "../data/cheeses.json" with { type: "json" };

try {
  await sequelize.sync({ force: true });

  const regionsData = data.regions;
  const regions = regionsData.map((regions) => ({ nom: regions }));
  const region = await Region.bulkCreate(regions);

  const caracteristiquesData = data.characteristics;
  const characteristics = caracteristiquesData.map((characteristics) => ({
    libelle: characteristics,
  }));
  const characteristic = await Characteristic.bulkCreate(characteristics);

  for (const cheese of data.cheeses) {
    const regionTrouvee = region.find((region) => region.nom === cheese.region);
    const newCheese = await Cheese.create({
      nom: cheese.name,
      description: cheese.description,
      reference: cheese.reference,
      lait: cheese.milk,
      prix: cheese.price,
      disponible: cheese.isAvailable,
      id_region: regionTrouvee.id,
    });

    const caracteristiquesListe = characteristic.filter((characteristic) =>
      cheese.characteristics.includes(characteristic.libelle),
    );

    await newCheese.addCharacteristics(caracteristiquesListe);
  }

  const nbRegions = await Region.count();
  const nbCaracteristiques = await Characteristic.count();
  const nbFromages = await Cheese.count();

  console.log(
    nbRegions,
    "régions,",
    nbCaracteristiques,
    "caractéristiques,",
    nbFromages,
    "fromages",
  );

  console.log("Yes top tu as pas tout casser!!!!");
} catch (error) {
  console.error("❌ Création impossible :", error.message);
} finally {
  await sequelize.close();
}
