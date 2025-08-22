// Array of colors
const colors = ["red", "green", "black", "yellow", "pink", "blue", "purple", "tomato"];


function randomBodyColor() {
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
}


function backgroundColor() {
    const para = document.getElementById("para");
    const colorInput = document.getElementById("box-color").value;
    if(colorInput) {
        para.style.backgroundColor = colorInput;
    }
}


function bodyBackgroundColor() {
    const colorInput = document.getElementById("body-color").value;
    if(colorInput) {
        document.body.style.backgroundColor = colorInput;
    }
}


randomBodyColor();
