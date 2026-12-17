const GreedyMenuItem=require('../classes/GreedyMenuItem');

// Greedy heuristic: pilih porsi berdasarkan efisiensi kalori per rupiah,
// lalu cek batas anggaran dan toleransi target. Ini pendekatan edukasi,
// bukan rekomendasi gizi atau solusi optimum global.
function optimizeMenu(foods, options) {
  const {targetCalories,budget,mealsPerDay,tolerancePercent}=options;
  const usable=foods.filter(f=>f.available && Number(f.caloriesPerPortion)>0 && Number(f.pricePerPortion)>=0)
    .map(f=>new GreedyMenuItem(f,1))
    .sort((a,b)=>b.efficiency-a.efficiency);
  const selected=[];
  let calories=0,cost=0;
  const upper=targetCalories*(1+tolerancePercent/100);
  const lower=targetCalories*(1-tolerancePercent/100);
  // Add a portion while it improves target proximity and stays within budget.
  // Each food is capped at 3 portions to avoid unrealistic repetition.
  const counts=new Map();
  let guard=0;
  while(calories<lower && guard<usable.length*3) {
    guard++;
    let best=null,bestScore=-Infinity;
    for(const candidate of usable){
      const id=candidate.food.id, count=counts.get(id)||0;
      if(count>=3 || cost+candidate.cost>budget) continue;
      if(calories+candidate.calories>upper) continue;
      const before=Math.abs(targetCalories-calories);
      const after=Math.abs(targetCalories-(calories+candidate.calories));
      const improvement=before-after;
      const score=improvement/(candidate.cost+1);
      if(score>bestScore){bestScore=score;best=candidate;}
    }
    if(!best) break;
    const id=best.food.id;
    counts.set(id,(counts.get(id)||0)+1);
    const slotIndex=selected.length%mealsPerDay;
    const slots=['Sarapan','Makan siang','Makan malam','Selingan 1','Selingan 2','Selingan 3'];
    const item=new GreedyMenuItem(best.food,1,slots[slotIndex]||'Selingan');
    selected.push(item);
    calories+=item.calories; cost+=item.cost;
  }
  const items=selected.map((x,i)=>({
    foodId:x.food.id,foodName:x.food.name,category:x.food.category,
    quantity:x.quantity,calories:x.calories,cost:x.cost,mealSlot:x.mealSlot
  }));
  let status;
  if(calories>=lower && calories<=upper && cost<=budget) status='Target dan anggaran terpenuhi';
  else if(cost>=budget && calories<lower) status='Anggaran tercapai sebelum target energi';
  else status='Hasil terdekat dari data menu tersedia';
  return {
    items,totalCalories:calories,totalCost:cost,
    remainingBudget:budget-cost,
    difference:calories-targetCalories,
    status,
    notes:`Greedy memilih porsi dengan peningkatan kedekatan ke target energi per rupiah. Toleransi ${tolerancePercent}%; setiap item dibatasi maksimal 3 porsi. Hasil bergantung pada data menu yang tersedia.`
  };
}
module.exports={optimizeMenu};
