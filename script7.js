let A=Number(prompt("Son 1 ni kiriting:"));
let B=Number(prompt("Son 2 ni kiriting:"));
let kichik=0;

if(A>B) {
    kichik=B;
    B=A;
}
else if(A<B) {
    kichik=A;
}
console.log("A:",kichik);
console.log("B:", B);
