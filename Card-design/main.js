const data = [
    {
        id: 1,
        imageurl: "image/image1.jpg",
        name: "Rose",
        details: "Their stems are usually prickly and their glossy green leaves. Roses are considered timeless gifts of love."
    },
    {
        id: 2,
        imageurl: "image/image2.jpg",
        name: "Daisy",
        details: "Distinguishing characteristics of the flowers called daisy include a central disk surrounded by ray-like petals."
    },
    {
        id: 3,
        imageurl: "image/image3.jpg",
        name: "Lilly",
        details: "The flowers consist of six petal-like segments, often forming a trumpet shape."
    },
    {
        id: 4,
        imageurl: "image/image4.jpg",
        name: "Flax Flower",
        details: "The seeds have been used for food, supplements, and oil. Fibers from this plant are used to make rope and paper."
    },
    {
        id: 5,
        imageurl: "image/image5.jpg",
        name: "Lotus",
        details: "Lotus is a plant with flowers, seeds, and leaves used for medicine and decoration."
    },
    {
        id: 6,
        imageurl: "image/image6.jpg",
        name: "Morning Glory",
        details: "These blooms are pleasing to the eye and attract butterflies. Perfect for pots with trellises."
    }
];

// Create container
const cardSection = document.getElementById("card-section");
const container = document.createElement("div");
container.classList.add("container");
cardSection.appendChild(container);

// Create row
const row = document.createElement("div");
row.classList.add("card-row");
container.appendChild(row);

// Generate cards
data.forEach(item => {
    const col = document.createElement("div");
    col.classList.add("card-col");
    row.appendChild(col);

    const card = document.createElement("div");
    card.classList.add("card-card");
    col.appendChild(card);

    const image = document.createElement("img");
    image.src = item.imageurl;
    card.appendChild(image);

    const title = document.createElement("h1");
    title.textContent = item.name;
    card.appendChild(title);

    const para = document.createElement("p");
    para.textContent = item.details;
    card.appendChild(para);
});
