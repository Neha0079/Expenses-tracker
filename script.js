
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");
const themeBtn = document.getElementById("themeBtn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions(){
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateUI(){

  transactionList.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((transaction, index)=>{

    const li = document.createElement("li");

    li.classList.add("transaction");

    if(transaction.amount > 0){
      li.classList.add("plus");
      totalIncome += transaction.amount;
    }else{
      li.classList.add("minus");
      totalExpense += Math.abs(transaction.amount);
    }

    li.innerHTML = `
      <span>${transaction.text}</span>
      <div>
        $${transaction.amount}
        <button class="delete-btn">X</button>
      </div>
    `;

    li.querySelector(".delete-btn").addEventListener("click", ()=>{
      transactions.splice(index,1);
      saveTransactions();
      updateUI();
    });

    transactionList.appendChild(li);

  });

  balance.innerText = `$${totalIncome - totalExpense}`;
  income.innerText = `$${totalIncome}`;
  expense.innerText = `$${totalExpense}`;
}

addBtn.addEventListener("click", ()=>{

  if(text.value.trim() === "" || amount.value.trim() === ""){
    alert("Please fill all fields");
    return;
  }

  transactions.push({
    text:text.value,
    amount:Number(amount.value)
  });

  text.value = "";
  amount.value = "";

  saveTransactions();
  updateUI();

});

themeBtn.addEventListener("click", ()=>{

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    themeBtn.innerHTML = "☀";
  }else{
    themeBtn.innerHTML = "🌙";
  }

});

updateUI();