export function middleware404 (req, res) {
    res.status(404).render('404.ejs',{ title: "La Cloche à Fromages - Page introuvable", css: "product" })
}