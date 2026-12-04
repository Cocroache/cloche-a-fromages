```
FROMAGE (id_fromage, nom, description, lait, prix, reference, disponible, #id_region)
REGION (id_region, nom)
CARACTERISTIQUE (id_caracteristique, libelle)
CARACTERISER(id_caracteristique,#id_fromage)
```

Clés primaires : id_fromage, id_region, id_caracteristique,
et pour CARACTERISER le couple (id_caracteristique, id_fromage).