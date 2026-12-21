let A=Number(prompt("Son 1 ni kiriting:"));
let B=Number(prompt("Son 2 ni kiriting:"));
let C=Number(prompt("Son 3 ni kiriting:"));


let katta1=0;
let katta2=0;

if (A>B && A>C) {
    katta1=A;
}
else if (B>A && B>C) {
    katta1=B;
}
else if (C>A && C>B) {
    katta1=C;
}

if (A>B && A<C || A>C && A<B) {
    katta2=A;
}
else if(B>A && B<C || B>C && B<A) {
    katta2=B;
}
else if(C>A && C<B || C>B && C<A) {
    katta2=C;
} 

console.log("Eng katta 2 ta sonlar yigindisi:", katta1+katta2);