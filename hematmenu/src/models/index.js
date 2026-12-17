const { Sequelize, DataTypes } = require('sequelize');
const path=require('path');
const sequelize=new Sequelize({dialect:'sqlite',storage:path.join(__dirname,'..','..','database.sqlite'),logging:false});

const Food=sequelize.define('Food',{
  name:{type:DataTypes.STRING,allowNull:false},
  category:{type:DataTypes.STRING,allowNull:false,defaultValue:'Lainnya'},
  caloriesPerPortion:{type:DataTypes.FLOAT,allowNull:false},
  pricePerPortion:{type:DataTypes.FLOAT,allowNull:false},
  available:{type:DataTypes.BOOLEAN,defaultValue:true}
});
const MealPlan=sequelize.define('MealPlan',{
  name:{type:DataTypes.STRING,allowNull:false},
  targetCalories:{type:DataTypes.FLOAT,allowNull:false},
  budget:{type:DataTypes.FLOAT,allowNull:false},
  mealsPerDay:{type:DataTypes.INTEGER,defaultValue:3},
  tolerancePercent:{type:DataTypes.FLOAT,defaultValue:10},
  actualCalories:{type:DataTypes.FLOAT,defaultValue:0},
  actualCost:{type:DataTypes.FLOAT,defaultValue:0},
  status:{type:DataTypes.STRING,defaultValue:'Dihitung'},
  algorithmNotes:{type:DataTypes.TEXT}
});
const PlanItem=sequelize.define('PlanItem',{
  quantity:{type:DataTypes.FLOAT,allowNull:false},
  calories:{type:DataTypes.FLOAT,allowNull:false},
  cost:{type:DataTypes.FLOAT,allowNull:false},
  mealSlot:{type:DataTypes.STRING,allowNull:false}
});
MealPlan.hasMany(PlanItem,{foreignKey:{name:'mealPlanId',allowNull:false},onDelete:'CASCADE'});
PlanItem.belongsTo(MealPlan,{foreignKey:{name:'mealPlanId',allowNull:false}});
Food.hasMany(PlanItem,{foreignKey:{name:'foodId',allowNull:false}});
PlanItem.belongsTo(Food,{foreignKey:{name:'foodId',allowNull:false}});
module.exports={sequelize,Food,MealPlan,PlanItem};
