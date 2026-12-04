# Modèles Sequelize

## Fromage (tables : cheese)

| Attribut | DataTypes | Options |
|---|---|---|
| nom | STRING | allowNull: false |
| description | TEXT | allowNull: false |
| lait | STRING | allowNull: false  |
| prix | DECIMAL(5, 2) | allowNull: false |
| reference | STRING | allowNull: false, unique: true |
| disponible | BOOLEAN | allowNull: false, defaultValue: true |

## Region (table : region)

| Attribut | DataTypes | Options |
|---|---|---|
| nom | STRING | allowNull: false, unique: true |

## Caracteristique (table : characteristic)

| Attribut | DataTypes | Options |
|---|---|---|
| libelle | STRING | allowNull: false, unique: true |

## Associations

| Modèle | Méthode | Modèle visé | Précisions |
|---|---|---|---|
| Region | hasMany | Cheese | as: 'cheeses' |
| Cheese | belongsTo | Region | as: 'region' |
| Cheese | belongsToMany | Characteristic | through: 'cheese_has_characteristic', as: 'characteristics' |
| Characteristic | belongsToMany | Cheese | through: 'cheese_has_characteristic', as: 'cheeses' |