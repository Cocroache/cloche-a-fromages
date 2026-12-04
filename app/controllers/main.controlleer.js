export function home(req, res) {
  res.render("home", { title: "La Cloche à Fromages - Accueil", css: "home" });
}

export function shop(req, res) {
  res.render("shop", { title: "La Cloche à Fromages - La boutique", css: "shop" });
}