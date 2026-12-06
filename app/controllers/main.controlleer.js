import { Cheese } from '../models/index.js';

export async function home(req, res) {
  try {
    const cheeses = await Cheese.findLatest(3);

    res.render("home", {
      title: "La Cloche à Fromages - Accueil",
      css: "home",
      cheeses,
    });
  } catch (error) {
    console.error(error);
    res.status(500).render("500", {
      title: "La Cloche à Fromages - Erreur serveur",
      css: "product",
    });
  }
}

export function shop(req, res) {
  res.render("shop", { title: "La Cloche à Fromages - La boutique", css: "shop" });
}

export async function catalog(req, res) {
  try{
    const cheeses = await Cheese.findAvailable();

    res.render("catalog",{
      title: "La Cloche à Fromages - Nos fromages",
      css: "catalog",
      cheeses,
    });
  } catch(error) {
    console.error(error);
    res.status(500).render("500", {
          title: "La Cloche à Fromages - Erreur serveur",
          css: "product",
    });
    
  }
  
}

export async function product(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(404).render("404", { title: "La Cloche à Fromages - Page introuvable", css: "product" });
    }

    const cheese = await Cheese.findByPk(id, {
      include: ['region', 'characteristics'],
    });

    if (!cheese) {
      return res.status(404).render("404", { title: "La Cloche à Fromages - Page introuvable", css: "product" });
    }

    res.render("product", {
      title: `La Cloche à Fromages - ${cheese.nom}`,
      css: "product",
      cheese,
    });
  } catch (error) {
     console.error(error);
    res.status(500).render("500", {
          title: "La Cloche à Fromages - Erreur serveur",
          css: "product",
    });
}
}