let n1;
let n2;
let select;

const tryMe = document.getElementById("tryMe");
let result;

function useMe(){
    setTimeout(function() {
        alert("please, use me...")
        useMe();
    }, 30000);
}

useMe();

function isValue() {
   return n1.trim() === "" || n2.trim() === "";
}

function isZero() {
    return Number(n2) === 0 && (select.trim() === '/' || select.trim() === '%')
}

function isPositive(){
    return Number(n1) < 0 || Number(n2) < 0;
}

function operations() {
    if (select == "+")
    {
        return Number(n1) + Number(n2);
    }
    else if (select == "-")
    {
        return Number(n1) - Number(n2);
    }
    else if (select == "*")
    {
        return Number(n1) * Number(n2);
    }
    else if (select == "/")
    {
        return Number(n1) / Number(n2);
    }
    else if (select == "%")
    {
        return Number(n1) % Number(n2);
    }
    return null;
}

tryMe.addEventListener("click", () => {

    n1 = document.getElementById("n1").value;
    n2 = document.getElementById("n2").value;
    select = document.getElementById("operation-select").value;
    
    if (tryMe )

    if (isValue())
    {
        alert("Error :(");
        console.log("Error :(");
    } 
    else if (isZero())
    {
        alert("It’s over 9000!");
        console.log("It’s over 9000!");
    }
    else if (isPositive())
    {
        alert("Error :(");
        console.log("Error :(");
    }
    else {
       console.log(operations());
        alert(operations()); 
    }
});