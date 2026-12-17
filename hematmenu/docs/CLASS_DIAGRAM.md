# Diagram Class OOP

```mermaid
classDiagram
class MenuItem {
  +food
  +quantity
  +calories
  +cost
  +describe()
}
class GreedyMenuItem {
  +mealSlot
  +efficiency
}
MenuItem <|-- GreedyMenuItem : inheritance
```

`MenuItem` menyimpan data makanan dan jumlah porsi, serta menyediakan getter kalori/biaya. `GreedyMenuItem` mewarisi `MenuItem`, menambahkan slot makan dan efisiensi energi per biaya. Ini memenuhi dua class dan inheritance.
