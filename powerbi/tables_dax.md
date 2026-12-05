# Tables calculées DAX

## Calendrier

```DAX
Calendrier =
ADDCOLUMNS (
    CALENDAR (
        DATE ( YEAR ( MIN ( sales[sale_day] ) ), 1, 1 ),
        DATE ( YEAR ( MAX ( sales[sale_day] ) ), 12, 31 )
    ),
    "Année", YEAR ( [Date] ),
    "N° mois", MONTH ( [Date] ),
    "Mois", FORMAT ( [Date], "mmm" ),
    "Année-Mois", FORMAT ( [Date], "yyyy-MM" ),
    "Trimestre", "T" & FORMAT ( QUARTER ( [Date] ), "0" )
)
```

## Produit

```DAX
Produit =
DISTINCT (
    SELECTCOLUMNS (
        sales,
        "item_name", sales[item_name]
    )
)
```

## Magasin

```DAX
Magasin =
DISTINCT (
    SELECTCOLUMNS (
        sales,
        "store_location", sales[store_location]
    )
)
```