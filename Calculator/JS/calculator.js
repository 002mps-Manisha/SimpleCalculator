function getValues(){
    let num1=
    parseFloat(document.getElementById("num1").value);
    let num2=
    parseFloat(document.getElementById("num2").value);

    return{num1,num2};
}


function add(){
    let {num1,num2} = getValues();
    document.getElementById("result").innerText=num1+num2;
}

function subtract(){
    let {num1,num2} = getValues();
    document.getElementById("result").innerText=num1-num2;
}

function multiply(){
    let {num1,num2} = getValues();
    document.getElementById("result").innerText=num1*num2;
}

function divide(){
    let {num1,num2} = getValues();
    document.getElementById("result").innerText=num2!==0? num1/num2:"Cannot divide by Zero";
}

function square(){
    let {num1,num2} = getValues();
    document.getElementById("result").innerText=num1*num1;
}

function cube(){
    let {num1,num2} = getValues();
    document.getElementById("result").innerText=num1*num1*num1;
}


