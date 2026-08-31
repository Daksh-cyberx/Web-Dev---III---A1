// first import the crypto module
const crypto = require("crypto");


for(let i=0;i<10;i++){
    const dice = crypto.randomInt(1, 7);
    console.log("Dice rolled:",dice)
}