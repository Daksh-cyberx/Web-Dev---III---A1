// first import the process module...
const process = require("process")

const userIp = process.argv

const operation = process.argv[2]
const a = process.argv[3]
const b = process.argv[4]


function add(x,y){
    console.log(x+y);
}

function subtraction(x,y){
    console.log(x-y);
}

function multiplication(x,y){
    console.log(x*y);
}

function division(x,y){
    console.log(x/y)
}

if(operation=="add"){
    add(a,b);
}
else if(operation=="subtraction"){
    subtraction(a,b);
}
else if(operation=="multiplication"){
    multiplication(a,b);
}
else if(operation == "division"){
    if(b == 0){
        console.log("Cannot divide by zero");
    }else{
        division(a,b);
    }
}
else{
    console.log("Invalid operation");
}