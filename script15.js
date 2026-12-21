let A=Number(prompt("Son 1 ni kiriting:"));
let B=Number(prompt("Son 2 ni kiriting:"));
let C=Number(prompt("Son 3 ni kiriting:"));
let D=Number(prompt("Son 4 ni kiriting:"));


if (A==B && B==C) {
    console.log("Tartib raqam:4");
}

else if(B==A && A==D) {
    console.log("Tartib raqam: 3");
}

else if(C==A && A==D) {
    console.log("Tartib raqam:2");
}

else if(D==B && B==C) {
    console.log("Tartib raqam:1");
}