let son=Number(prompt("Sonni kiriting:"));

if (son>0) {
    son=son+1;
}
else if(son<0) {
    son=son-2;
}
else {
    son=10;
}

console.log("Son:",son);