let son1=Number(prompt("Son 1 ni kiriting:"));
let son2=Number(prompt("Son 2 ni kiriting:"));

let kichik=0;

if (son1<son2) {
    kichik=son1;
}

else if(son2<son1) {
    kichik=son2;
}

console.log("Kichik son:", kichik);