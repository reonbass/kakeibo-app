let data = [];
let chart;

let incomeChart;
let expenseChart;

load();


function addItem(){

  const type = document.getElementById("type").value;
  const name = document.getElementById("name").value;
  const price = Number(document.getElementById("price").value);
  const date = document.getElementById("date").value;

 if(!name || !price || !date){
    alert("入力して");
    return;
  }

  data.push({type,name,price,date});

  save();
  render();
}

function save(){
  localStorage.setItem("kakeibo", JSON.stringify(data));
}

function load(){
  const saved = localStorage.getItem("kakeibo");
  if(saved) data = JSON.parse(saved);
  render();
}

function render(){

  let income = 0;
  let expense = 0;

  data.forEach(d => {

    if(d.type === "income"){
      income += d.price;
    }

    if(d.type === "expense"){
      expense += d.price;
    }

  });

  document.getElementById("balance").innerText =
    "¥" + (income - expense).toLocaleString();

  document.getElementById("incomeText").innerText =
    "¥" + income.toLocaleString();

  document.getElementById("expenseText").innerText =
    "¥" + expense.toLocaleString();

  renderChart();
  renderIncomeChart();
  renderExpenseChart();
}

function renderChart(){

  const now = new Date();

  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();

  const categoryMap = {};

  data.forEach(d=>{

    if(d.type !== "expense") return;

    const itemDate = new Date(d.date);

    if(itemDate.getMonth() !== thisMonth) return;
    if(itemDate.getFullYear() !== thisYear) return;

    const category = d.name || "その他";

    if(!categoryMap[category]){
      categoryMap[category] = 0;
    }

    categoryMap[category] += d.price;

  });

  const labels = Object.keys(categoryMap);
  const values = Object.values(categoryMap);

  const ctx = document.getElementById("pieChart");

  if(chart) chart.destroy();

  chart = new Chart(ctx,{

    type:"doughnut",

    data:{
      labels:labels,
      datasets:[{
        data:values
      }]
    },

    options:{
      responsive:true,
      maintainAspectRatio:false
    }

  });

}
function renderIncomeChart(){

  const monthly = new Array(12).fill(0);

  data.forEach((d,i)=>{
    if(d.type === "income"){
      const m = new Date(d.date).getMonth();
      monthly[m] += d.price;
    }
  });

  const ctx = document.getElementById("incomeChart");

  if(incomeChart) incomeChart.destroy();

  incomeChart = new Chart(ctx,{
    type:"bar",
    data:{
      labels:["1","2","3","4","5","6","7","8","9","10","11","12"],
      datasets:[{data:monthly}]
    }
  });
}
function renderExpenseChart(){

  const monthly = new Array(12).fill(0);

  data.forEach(d=>{
    if(d.type === "expense"){
      const m = new Date(d.date).getMonth();
      monthly[m] += d.price;
    }
  });

  const ctx = document.getElementById("expenseChart");

  if(expenseChart) expenseChart.destroy();

  expenseChart = new Chart(ctx,{
    type:"bar",
    data:{
      labels:["1","2","3","4","5","6","7","8","9","10","11","12"],
      datasets:[{data:monthly}]
    }
  });
}
function deleteItem(index){

  data.splice(index,1);

  save();
  render();

}