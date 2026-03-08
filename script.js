const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const rate = document.getElementById("rate");
const history = document.getElementById("history");
const swapBtn = document.getElementById("swap");

const currencies = ["USD","INR","EUR","GBP","JPY","AUD","CAD","CNY"];

currencies.forEach(c=>{

let option1 = new Option(c,c);
let option2 = new Option(c,c);

fromCurrency.add(option1);
toCurrency.add(option2);

});

fromCurrency.value="USD";
toCurrency.value="INR";

amount.addEventListener("input",convertCurrency);
fromCurrency.addEventListener("change",convertCurrency);
toCurrency.addEventListener("change",convertCurrency);

swapBtn.addEventListener("click",()=>{

let temp=fromCurrency.value;
fromCurrency.value=toCurrency.value;
toCurrency.value=temp;

convertCurrency();

});

async function convertCurrency(){

let amt=amount.value;

if(amt==="") return;

let url=`https://api.exchangerate-api.com/v4/latest/${fromCurrency.value}`;

let response=await fetch(url);

let data=await response.json();

let exchangeRate=data.rates[toCurrency.value];

rate.innerText=`1 ${fromCurrency.value} = ${exchangeRate} ${toCurrency.value}`;

let converted=(amt*exchangeRate).toFixed(2);

result.innerText=`${amt} ${fromCurrency.value} = ${converted} ${toCurrency.value}`;

addHistory(`${amt} ${fromCurrency.value} → ${converted} ${toCurrency.value}`);

}

function addHistory(text){

let li=document.createElement("li");

li.innerText=text;

history.prepend(li);

if(history.children.length>5){

history.removeChild(history.lastChild);

}

}

document.getElementById("darkMode").onclick=()=>{

document.body.classList.toggle("dark");

};