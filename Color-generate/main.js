const colours = ["Blue", "Black", "Green", "Yellow", "Red", "Orange", "White", "Pink", "Brown", "Grey"];

const collection = document.getElementById("collection");
const btn = document.getElementById("btn");

btn.addEventListener("click", generate);

function generate() {
  // Clear previous list
  collection.innerHTML = "";

  // Shuffle colors to avoid repetition
  const shuffled = [...colours].sort(() => Math.random() - 0.5);

  shuffled.forEach(colorName => {
    const listItem = document.createElement("li");
    listItem.textContent = colorName;
    listItem.style.color = colorName.toLowerCase();

    collection.appendChild(listItem);
  });
}
