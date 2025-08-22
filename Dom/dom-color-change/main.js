// Box color change
function colorChange() {
    const box = document.getElementById("box");
    const colorValue = box.value;
    if (colorValue) {
        box.style.backgroundColor = colorValue;
    }
}

// Body color change
function bodyColorChange() {
    const bodyColorValue = document.getElementById("body").value;
    if (bodyColorValue) {
        document.body.style.backgroundColor = bodyColorValue;
    }
}

// Paragraph font size change
function paraChange() {
    const para = document.getElementById("para");
    para.style.fontSize = "45px";
}
