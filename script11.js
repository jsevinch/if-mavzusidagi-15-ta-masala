let A=Number(prompt("Son 1 ni kiriting:"));
let B=Number(prompt("Son 2 ni kiriting:"));
let C=Number(prompt("Son 3 ni kiriting:"));

if (A>C && A<B || A>B && A<C) {
    console.log("O'rtacha son A: ", A);
}
else if (C>A && C<B || C>B && C<A) {
    console.log("O'rtacha son C:", C);
}

else if (B>A && B<C || B>C && B<A) {
    console.log("O'rtacha son B:", B);
}
