class MenuItem {
  constructor(food, quantity=1) {
    this.food=food;
    this.quantity=quantity;
  }
  get calories(){ return Number(this.food.caloriesPerPortion)*this.quantity; }
  get cost(){ return Number(this.food.pricePerPortion)*this.quantity; }
  describe(){ return `${this.food.name} (${this.quantity} porsi)`; }
}
module.exports=MenuItem;
