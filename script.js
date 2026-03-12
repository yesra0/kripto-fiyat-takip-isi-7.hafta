const API_URL = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd";

const btcText = document.getElementById("btc");
const ethText = document.getElementById("eth");
const dogeText = document.getElementById("doge");
const timeText = document.getElementById("time");

async function getPrices(){

btcText.innerText = "Loading...";
ethText.innerText = "Loading...";
dogeText.innerText = "Loading...";

btcText.className = "loading";
ethText.className = "loading";
dogeText.className = "loading";

try{

const response = await fetch(API_URL);

const data = await response.json();

console.log(data);

const btc = data.bitcoin.usd;
const eth = data.ethereum.usd;
const doge = data.dogecoin.usd;

btcText.innerText = "$" + btc.toLocaleString();
ethText.innerText = "$" + eth.toLocaleString();
dogeText.innerText = "$" + doge;

if(btc > 50000){
btcText.className = "green";
}else{
btcText.className = "red";
}

ethText.className = "";
dogeText.className = "";

const now = new Date();

timeText.innerText =
now.getHours() + ":" +
String(now.getMinutes()).padStart(2,"0") + ":" +
String(now.getSeconds()).padStart(2,"0");

}catch(error){

console.log("Hata:",error);

btcText.innerText = "Hata!";
ethText.innerText = "Hata!";
dogeText.innerText = "Hata!";
}

}

getPrices();

setInterval(getPrices,30000);
