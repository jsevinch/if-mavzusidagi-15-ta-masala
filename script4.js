let son1=Number(prompt("Son 1 ni kiriting:"));
let son2=Number(prompt("Son 2 ni kiriting:"));
let katta=0;

if(son1>son2){
    katta=son1;
}

else if(son2>son1) {
    katta=son2;
}

console.log("Katta son:", katta);