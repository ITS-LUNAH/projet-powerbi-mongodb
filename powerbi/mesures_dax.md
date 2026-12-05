# Mesures DAX

```DAX
CA =
SUM ( sales[line_total] )

CA N-1 =
CALCULATE (
    [CA],
    SAMEPERIODLASTYEAR ( Calendrier[Date] )
)

Croissance % =
DIVIDE ( [CA] - [CA N-1], [CA N-1], 0 )

Nb Lignes Articles =
COUNTROWS ( sales )

Nb Ventes =
DISTINCTCOUNT ( sales[sale_id] )

Panier Moyen =
DIVIDE ( [CA], [Nb Ventes], 0 )

Quantité Vendue =
SUM ( sales[item_quantity] )

Satisfaction Moyenne =
AVERAGEX (
    VALUES ( sales[sale_id] ),
    CALCULATE ( MAX ( sales[customer_satisfaction] ) )
)

Taux Coupons =
DIVIDE (
    CALCULATE (
        DISTINCTCOUNT ( sales[sale_id] ),
        sales[coupon_used] = TRUE ()
    ),
    [Nb Ventes],
    0
)
```