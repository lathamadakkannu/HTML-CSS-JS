const questions = document.querySelectorAll(".accordion-question");

questions.forEach((question) => {
    question.addEventListener("click", () => {
        const answer = question.nextElementSibling;

        // Toggle the answer
        if (answer.style.display === "block") {
            answer.style.display = "none";
            question.querySelector("i").style.transform = "rotate(0deg)";
        } else {
            answer.style.display = "block";
            question.querySelector("i").style.transform = "rotate(180deg)";
        }
    });
});
