let A=Number(prompt("Son 1 ni kiriting:"));
let B=Number(prompt("Son 2 ni kiriting:"));
let C=Number(prompt("Son 3 ni kiriting:"));

if (A>B && A>C && B>C || A<B && A<C && B<C) {
    A=A*2;
    B=B*2;
    C=C*2;
}
else {
    A=-A;
    B=-B;
    C=-C;
}

console.log("A:",A);
console.log("B:",B);
console.log("C:",C);