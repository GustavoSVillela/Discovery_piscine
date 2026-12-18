let n1;
let n2;
let select;

const $tryMe = $("#tryMe");
let timerID;

function useMe(){
    clearTimeout(timerID);
    timerID = setTimeout(function() {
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

$tryMe.on("click", () => {

    n1 = $("#n1").val();
    n2 = $("#n2").val();
    select = $("#operation-select").val();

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