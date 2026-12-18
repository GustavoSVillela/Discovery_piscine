const $balloon = $("#balloon");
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
        $("#balloon").css({width: size + "px", height: size + "px"});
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
    $("#balloon").css("background-color", color[index]);
}

$balloon.on("click", () => {
    size += upper;
    $("#balloon").css({width: size + "px", height: size + "px"});
   explodeBalloon();
   incrementarColor();
})

$balloon.on("mouseleave", () => {
    if (size > startsize)
    {    
        size -= lower;
        $("#balloon").css({width: size + "px", height: size + "px"});
        decrementarColor();
    }
    else {
        decrementarColor();
    }
})





