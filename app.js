
function analyzeMarket(){

let ema20 = 45200;
let ema50 = 45080;
let ema200 = 44800;
let price = 45300;
let prevClose = 45120;
let high = 45350;
let low = 44950;

let trend = "";
let strength = "";

if(ema20 > ema50 && ema50 > ema200 && price > ema20){
trend = "BULLISH";
strength = "Strong Buyers Control";
}
else if(ema20 < ema50 && ema50 < ema200 && price < ema20){
trend = "BEARISH";
strength = "Strong Sellers Control";
}
else{
trend = "SIDEWAYS";
strength = "No Trade Zone";
}

document.getElementById("trend").innerText = "Trend: " + trend;
document.getElementById("strength").innerText = strength;

// Tomorrow Bias Logic
let bias = "";
let probability = "";
let range = "";

if(trend === "BULLISH" && price > prevClose){
bias = "Bullish Continuation";
probability = "Probability: 65%";
range = "Expected Range: " + (price-100) + " - " + (price+200);
}
else if(trend === "BEARISH" && price < prevClose){
bias = "Bearish Continuation";
probability = "Probability: 63%";
range = "Expected Range: " + (price-200) + " - " + (price+100);
}
else{
bias = "Neutral / Reversal Possible";
probability = "Probability: 50%";
range = "Expected Range: " + (price-150) + " - " + (price+150);
}

document.getElementById("bias").innerText = "Bias: " + bias;
document.getElementById("probability").innerText = probability;
document.getElementById("range").innerText = range;

// Trade Setup
let entry = price;
let sl = trend === "BULLISH" ? low : high;
let target = trend === "BULLISH" ? price + (price-sl)*2 : price - (sl-price)*2;
let rr = "1:2";

document.getElementById("entry").innerText = "Entry: " + entry;
document.getElementById("sl").innerText = "Stop Loss: " + sl;
document.getElementById("target").innerText = "Target: " + Math.round(target);
document.getElementById("rr").innerText = "Risk Reward: " + rr;

}
