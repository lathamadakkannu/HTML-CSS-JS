/* ===== Design 1: Slide Down Tooltip ===== */
const tooltipBtn = document.querySelector(".tooltip-btn");
const tooltipContent = document.querySelector(".tooltip-content");
const tooltipClose = document.querySelector(".tooltip-content .close");

tooltipBtn.addEventListener("click", () => tooltipContent.classList.toggle("show"));
tooltipClose.addEventListener("click", () => tooltipContent.classList.remove("show"));

/* ===== Design 3: Fade-in Tooltip Card ===== */
const fadeBtn = document.querySelector(".fade-btn");
const fadeTooltip = document.querySelector(".fade-tooltip");
const fadeClose = document.querySelector(".fade-close");

fadeBtn.addEventListener("click", () => fadeTooltip.classList.toggle("show"));
fadeClose.addEventListener("click", () => fadeTooltip.classList.remove("show"));
