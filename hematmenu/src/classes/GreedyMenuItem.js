const MenuItem=require('./MenuItem');
// Inheritance: GreedyMenuItem mewarisi properti dan method MenuItem.
class GreedyMenuItem extends MenuItem {
  constructor(food, quantity=1, mealSlot='Makan utama') {
    super(food,quantity);
    this.mealSlot=mealSlot;
  }
  get efficiency(){ return this.cost>0 ? this.calories/this.cost : this.calories; }
}
module.exports=GreedyMenuItem;
