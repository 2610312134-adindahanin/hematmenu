require('dotenv').config();
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const { sequelize, Food, MealPlan, PlanItem } = require('./models');
const { optimizeMenu } = require('./services/greedyOptimizer');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.locals.money = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n)||0);
app.locals.number = n => new Intl.NumberFormat('id-ID').format(Number(n)||0);

app.get('/', async (req,res,next) => {
  try {
    const recent = await MealPlan.findAll({ order:[['createdAt','DESC']], limit:5 });
    const foodCount = await Food.count();
    res.render('home',{recent,foodCount});
  } catch(e){next(e);}
});

app.get('/plans/new', async (req,res,next)=>{
  try { const foods=await Food.findAll({where:{available:true},order:[['name','ASC']]});
    res.render('new-plan',{foods,error:null,values:{}});
  } catch(e){next(e);}
});

app.post('/plans', async (req,res,next)=>{
  try {
    const {name, targetCalories, budget, mealsPerDay, tolerancePercent} = req.body;
    const values={name,targetCalories,budget,mealsPerDay,tolerancePercent};
    const target=Number(targetCalories), maxBudget=Number(budget);
    if(!name || !Number.isFinite(target) || target<=0 || !Number.isFinite(maxBudget) || maxBudget<=0){
      const foods=await Food.findAll({where:{available:true}});
      return res.status(400).render('new-plan',{foods,error:'Nama, target energi, dan anggaran harus diisi dengan angka positif.',values});
    }
    const foods=await Food.findAll({where:{available:true}});
    const result=optimizeMenu(foods.map(f=>f.toJSON()), {
      targetCalories:target, budget:maxBudget,
      mealsPerDay:Math.max(1,Math.min(6,Number(mealsPerDay)||3)),
      tolerancePercent:Math.max(0,Math.min(30,Number(tolerancePercent)||10))
    });
    const plan=await sequelize.transaction(async t=>{
      const p=await MealPlan.create({
        name, targetCalories:target, budget:maxBudget,
        mealsPerDay:Math.max(1,Math.min(6,Number(mealsPerDay)||3)),
        tolerancePercent:Math.max(0,Math.min(30,Number(tolerancePercent)||10)),
        actualCalories:result.totalCalories, actualCost:result.totalCost,
        status:result.status, algorithmNotes:result.notes
      },{transaction:t});
      for(const item of result.items){
        await PlanItem.create({mealPlanId:p.id,foodId:item.foodId,quantity:item.quantity,
          calories:item.calories,cost:item.cost,mealSlot:item.mealSlot},{transaction:t});
      }
      return p;
    });
    res.redirect(`/plans/${plan.id}`);
  } catch(e){next(e);}
});

app.get('/plans', async (req,res,next)=>{
  try { const plans=await MealPlan.findAll({order:[['createdAt','DESC']]}); res.render('plans',{plans}); }
  catch(e){next(e);}
});

app.get('/plans/:id', async (req,res,next)=>{
  try {
    const plan=await MealPlan.findByPk(req.params.id,{include:[{model:PlanItem,include:[Food]}]});
    if(!plan) return res.status(404).render('error',{message:'Rencana menu tidak ditemukan.'});
    res.render('result',{plan});
  } catch(e){next(e);}
});

app.get('/plans/:id/edit', async (req,res,next)=>{
  try { const plan=await MealPlan.findByPk(req.params.id);
    if(!plan) return res.status(404).render('error',{message:'Rencana menu tidak ditemukan.'});
    res.render('edit-plan',{plan});
  } catch(e){next(e);}
});

app.put('/plans/:id', async (req,res,next)=>{
  try {
    const plan=await MealPlan.findByPk(req.params.id);
    if(!plan) return res.status(404).render('error',{message:'Rencana menu tidak ditemukan.'});
    await plan.update({name:req.body.name});
    res.redirect(`/plans/${plan.id}`);
  } catch(e){next(e);}
});

app.delete('/plans/:id', async (req,res,next)=>{
  try { const plan=await MealPlan.findByPk(req.params.id);
    if(plan) await plan.destroy();
    res.redirect('/plans');
  } catch(e){next(e);}
});

app.get('/foods', async (req,res,next)=>{
  try {const foods=await Food.findAll({order:[['name','ASC']]});res.render('foods',{foods});}
  catch(e){next(e);}
});

app.post('/foods', async (req,res,next)=>{
  try {
    const {name,category,caloriesPerPortion,pricePerPortion} = req.body;
    if(!name || Number(caloriesPerPortion)<=0 || Number(pricePerPortion)<0) return res.redirect('/foods');
    await Food.create({name,category,caloriesPerPortion:Number(caloriesPerPortion),pricePerPortion:Number(pricePerPortion),available:true});
    res.redirect('/foods');
  } catch(e){next(e);}
});

app.delete('/foods/:id', async (req,res,next)=>{
  try { const food=await Food.findByPk(req.params.id); if(food) await food.update({available:false}); res.redirect('/foods');}
  catch(e){next(e);}
});

app.use((err,req,res,next)=>{
  console.error(err);
  res.status(500).render('error',{message:'Terjadi kesalahan pada aplikasi. Periksa terminal untuk detail.'});
});

const PORT=process.env.PORT||3000;
(async()=>{
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    const count=await Food.count();
    if(!count) await Food.bulkCreate(require('./seed/foods'));
    app.listen(PORT,()=>console.log(`HematMenu berjalan di http://localhost:${PORT}`));
  } catch(err){console.error('Gagal menjalankan aplikasi:',err);process.exit(1);}
})();
