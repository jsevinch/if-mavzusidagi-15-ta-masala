let A=Number(prompt("Son 1 ni kiriting:"));
let B=Number(prompt("Son 2 ni kiriting:"));
let C=Number(prompt("Son 3 ni kiriting:"));

if (A<B && A<C) {
    console.log("A eng kichik son:", A);
}
else if (B<A && B<C) {
    console.log("B eng kichik son:", B);
}
else if(C<B && C<A) {
    console.log("C eng kichik son:", C);
}