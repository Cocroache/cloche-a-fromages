```
CHESSE (id_cheese, nom, description, lait, prix, reference, disponible, #id_region)
REGION (id_region, nom)
CHARACTERISTIC (id_characteristic, libelle)
CARACTERISER(#id_characteristic,#id_cheese)
```

Clés primaires : id_cheese, id_region, id_caracteristique,
et pour CARACTERISER le couple (id_characteristic, id_cheese).