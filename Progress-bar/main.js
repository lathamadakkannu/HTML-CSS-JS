const progressBar = document.getElementById("bar");
const loadingText = document.getElementById("loading");

let barWidth = 0;

// Function to update progress
const updateProgress = () => {
  if (barWidth >= 100) return;

  barWidth++;
  progressBar.style.width = `${barWidth}%`;
  loadingText.textContent = barWidth === 100
    ? `${barWidth}% Download Completed`
    : `${barWidth}% Download in Progress`;
};

// Animate progress every 50ms for smooth effect
const interval = setInterval(() => {
  if (barWidth === 100) {
    clearInterval(interval);
  } else {
    updateProgress();
  }
}, 50);
