const balloon = document.getElementById("balloon");
const startsize = 200;
const maxsize = 420;
const upper = 10;
const lower = 5;
const color = ["red", "green", "blue"];
let index = 0;
let size = startsize;

function explodeBalloon() {
    if (size > maxsize)
    {
        size = startsize;
        balloon.style.width = startsize + "px";
        balloon.style.height = startsize + "px";
    }
}

function incrementarColor () {
    index = (index + 1) % color.length;
    changeColor();
}

function decrementarColor () {
    index = (index - 1 + color.length) % color.length;
    changeColor();
}

function changeColor() {
    balloon.style.backgroundColor = color[index];
}

balloon.addEventListener("click", () => {
    size += upper;
    balloon.style.width = size + "px";
    balloon.style.height = size + "px";
   explodeBalloon();
   incrementarColor();
})

balloon.addEventListener("mouseleave", () => {
    if (size > startsize)
    {    
        size -= lower;
        balloon.style.width = size + "px";
        balloon.style.height = size + "px";
        decrementarColor();
    }
    else {
        decrementarColor();
    }
})





