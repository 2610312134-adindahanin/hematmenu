# ERD Database

```mermaid
erDiagram
  MEALPLAN ||--o{ PLANITEM : contains
  FOOD ||--o{ PLANITEM : selected_as
  MEALPLAN {
    int id PK
    string name
    float targetCalories
    float budget
    float actualCalories
    float actualCost
    string status
  }
  FOOD {
    int id PK
    string name
    string category
    float caloriesPerPortion
    float pricePerPortion
    boolean available
  }
  PLANITEM {
    int id PK
    int MealPlanId FK
    int FoodId FK
    float quantity
    float calories
    float cost
    string mealSlot
  }
```

Relasi: satu MealPlan memiliki banyak PlanItem; satu Food dapat muncul pada banyak PlanItem. PlanItem menjadi tabel penghubung yang menyimpan jumlah porsi, nilai energi/biaya, dan slot makan.
