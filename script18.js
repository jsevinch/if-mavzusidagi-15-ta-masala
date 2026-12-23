let son=Number(prompt("Sonni kiriting:"));

if (son>9 && son<100 && son%2==0) {
    console.log ("Bu son ikki xonali juft son");
}

else if (son>99 && son<1000 && son%2==0) {
    console.log ("Bu son uch xonali juft son");
}

else if (son>9 && son<100 && son%2!==0) {
    console.log ("Bu son ikki xonali toq son");
}

else if (son>99 && son<1000 && son%2!==0) {
    console.log ("Bu son uch xonali toq son");
}

else {
    console.log("Siz bir xonali yoki manfiy son kiritdingiz");
}



