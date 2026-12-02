const balanceEl=document.createElement("p");
balanceEl.innerText="Balance: 0";
const incomeEl=document.createElement("p");
incomeEl.innerText="Income: 0";
const expenseEl=document.createElement("p");
expenseEl.innerText="Expense: 0";

const allBtn=document.createElement('button');
allBtn.innerText="All";
const incomeBtn=document.createElement('button');
incomeBtn.innerText="Income";
const expenseBtn=document.createElement('button');
expenseBtn.innerText="Expense";

const titleInput=document.createElement("input");
titleInput.placeholder="'Description (e.g: Salay, Coffee)'";
const amountInput=document.createElement("input");
amountInput.placeholder="'amount (+income, -expense)'";
amountInput.type="number";
const addBtn=document.createElement('button');
addBtn.innerText="Add Transction";

const ull=document.createElement("ul");

document.body.appendChild(titleInput);
document.body.appendChild(amountInput);
document.body.appendChild(addBtn);
document.body.appendChild(allBtn);
document.body.appendChild(incomeBtn);
document.body.appendChild(expenseBtn);
document.body.appendChild(ull);
document.body.appendChild(balanceEl)
document.body.appendChild(incomeEl)
document.body.appendChild(expenseEl)


let transactions=JSON.parse(localStorage.getItem("transactions")) || [];


function renderTransaction(item){
    const LII=document.createElement('li');
    const delBtn=document.createElement('button');
    delBtn.innerText="x";

    LII.dataset.id=item.id;
    LII.innerText=`${item.title} : ${item.amount}`;
    LII.appendChild(delBtn);
    ull.appendChild(LII);
}

transactions.forEach(item => {
    renderTransaction(item);
});

function updateSummary(){
    const balance=transactions.reduce((sum, item)=> sum+item.amount, 0);
    const totalBanalce=transactions.filter(item=> item.amount>0).reduce((sum, item)=> sum+item.amount, 0);
    const totalExpence=transactions.filter(item=> item.amount<0).reduce((sum, item)=> sum+item.amount, 0);

    balanceEl.innerText=`Balance: ${balance}`;
    incomeEl.innerText=`Income ${totalBanalce}`;
    expenseEl.innerText=`Expense ${totalExpence}`;
}

updateSummary();


function renderFiltered(category){
    ull.innerHTML="";
    let filtered=transactions;

    if (category=="income")
    {
        filtered=transactions.filter(item=> item.amount > 0);
    }
    
    if(category=="expense")
    {
        filtered=transactions.filter(item=> item.amount<0);
    }

    filtered.forEach(item=> renderTransaction(item));
}

addBtn.addEventListener("click", function(){
    const title=titleInput.value.trim();
    const amount=Number(amountInput.value);
    if(title=="" || amount==0 || Number.isNaN(amount)) return;

    const newTransaction={id: Date.now(), title:title, amount:amount};

    transactions.push(newTransaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    renderTransaction(newTransaction);
    updateSummary()

    amountInput.value="";
    titleInput.value="";
})

ull.addEventListener("click", function(event){
    if(event.target.tagName=="BUTTON"){

        const liiElement=event.target.parentElement;
        const clickedId=liiElement.dataset.id;
        transactions=transactions.filter(item=> item.id !== Number(clickedId));
            localStorage.setItem("transactions", JSON.stringify(transactions));

        liiElement.remove();
        updateSummary()
    }
})


allBtn.addEventListener("click", ()=> renderFiltered("all"));
incomeBtn.addEventListener("click", ()=>renderFiltered("income"));
expenseBtn.addEventListener("click", ()=>renderFiltered("expense"));