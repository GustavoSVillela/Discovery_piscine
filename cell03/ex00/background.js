function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    return "rgb(" + r + "," + g + "," + b + ")";
}

const   btn = document.getElementById("btn");

btn.addEventListener("click", function changeColor() {
    document.body.style.backgroundColor = getRandomColor();
})