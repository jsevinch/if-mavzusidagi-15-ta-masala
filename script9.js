let A=Number(prompt("Son 1 ni kiriting:"));
let B=Number(prompt("Son 2 ni kiriting:"));

if (A>B) {
    B=A;
}
else if(B>A) {
    A=B;
}
else {
    A=0;
    B=0;
}

console.log("A:",A);
console.log("B:",B);
